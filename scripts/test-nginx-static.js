#!/usr/bin/env node

// Run with npm run test:nginx. Requires Docker with Compose.
// A temporary nginx container serves both the fixtures and a local stand-in for Node.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { after, before, test } = require('node:test');
const { setTimeout: delay } = require('node:timers/promises');
const { gzipSync } = require('node:zlib');

const root = path.resolve(__dirname, '..');
const assets = [
  'favicon.ico', 'assets/icon/favicon.ico', 'assets/images/cover.jpg', 'assets/theme.css',
  'static-html/menu.htm', 'svg/book.svg'
];
const bundles = ['main-EXAMPLE.js', 'styles-EXAMPLE.css', 'media/font-EXAMPLE.woff2'];
let fixture, container, base;

function docker(...args) {
  return execFileSync('docker', args, { cwd: root, encoding: 'utf8' }).trim();
}

function write(file, data) {
  const target = path.join(fixture, 'static', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data);
}

async function request(url, encoding = 'identity') {
  const response = await fetch(base + url, {
    headers: { 'Accept-Encoding': encoding }, redirect: 'manual', signal: AbortSignal.timeout(5000)
  });
  return { status: response.status, headers: response.headers, body: await response.text() };
}

before(async () => {
  const compose = JSON.parse(docker('compose', '-f', 'compose.yml', 'config', '--format', 'json'));
  fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'nginx-static-'));
  // Change the default subpath in the test copy to catch hard-coded locale names.
  // Echo requests reaching @backend so only nginx can return a static 404.
  const config = fs.readFileSync(path.join(root, 'nginx.conf'), 'utf8')
    .replace(/set\s+\$default_locale\s+[^;]+;/, 'set $default_locale fr-ca;');
  fs.writeFileSync(path.join(fixture, 'nginx.conf'), config + `
server {
  listen 127.0.0.1:4201;
  return 200 "backend $request_uri";
}
`);
  for (const locale of ['fr-ca', 'de']) {
    for (const file of [...assets, ...bundles, 'robots.txt', 'sitemap.txt', 'index.csr.html']) {
      write(`${locale}/${file}`, `${locale} ${file}`);
    }
  }
  write('fr-ca/main-EXAMPLE.js.gz', gzipSync('fr-ca main-EXAMPLE.js'));
  write('assets/root.png', 'root copy');
  write('fr-ca/assets/root.png', 'localized copy');
  write('fr-ca/assets/default-only.png', 'default locale only');
  // An explicitly localized miss must never be retried under a second prefix.
  write('fr-ca/de/assets/default-only.png', 'nested asset');
  write('fr-ca/de/media/missing.woff2', 'nested font');
  write('fr-ca/other/favicon.ico', 'nested favicon');

  const args = ['run', '--rm', '--add-host', 'web:127.0.0.1',
    '--mount', `type=bind,src=${path.join(fixture, 'nginx.conf')},dst=/etc/nginx/conf.d/default.conf,readonly`,
    '--mount', `type=bind,src=${path.join(fixture, 'static')},dst=/static,readonly`];
  const image = compose.services.nginx.image;
  docker(...args, image, 'nginx', '-t');
  container = docker(...args, '--detach', '--publish', '127.0.0.1::80', image);
  base = 'http://' + docker('port', container, '80/tcp');
  // The host port can appear before nginx starts accepting connections.
  for (let attempt = 0; ; attempt++) {
    try {
      await request('/robots.txt');
      break;
    } catch (error) {
      if (attempt >= 30) {
        throw error;
      }
      await delay(100);
    }
  }
});

after(() => {
  try {
    if (container) {
      docker('stop', container);
    }
  } finally {
    if (fixture) {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  }
});

for (const file of [...assets, ...bundles]) {
  test(`locale selection and cache policy for ${file}`, async () => {
    const immutable = bundles.includes(file);
    for (const prefix of ['', 'fr-ca/', 'de/']) {
      const url = `/${prefix}${file}?v=1`;
      const { status, headers, body } = await request(url);
      assert.equal(status, 200, url);
      assert.equal(body, `${prefix === 'de/' ? 'de' : 'fr-ca'} ${file}`, url);
      const cache = headers.get('cache-control')?.split(/,\s*/) ?? [];
      assert.ok(cache.includes(immutable ? 'max-age=31536000' : 'max-age=86400'), url);
      assert.ok(cache.includes('public'), url);
      assert.equal(cache.includes('immutable'), immutable, url);
      assert.equal(headers.get('x-content-type-options'), 'nosniff', url);
      assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin', url);
    }
  });
}

test('an existing root file takes precedence for an unprefixed request', async () => {
  assert.equal((await request('/assets/root.png')).body, 'root copy');
  assert.equal((await request('/fr-ca/assets/root.png')).body, 'localized copy');
});

test('direct CSR shell requests use the regular static file fallback', async () => {
  for (const prefix of ['', 'fr-ca/', 'de/']) {
    const url = `/${prefix}index.csr.html?v=1`;
    const { status, headers, body } = await request(url);
    assert.equal(status, 200, url);
    assert.equal(body, `${prefix === 'de/' ? 'de' : 'fr-ca'} index.csr.html`, url);
    assert.equal(headers.get('cache-control'), null, url);
    assert.equal(headers.get('expires'), null, url);
    assert.equal(headers.get('x-content-type-options'), 'nosniff', url);
    assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin', url);
  }
});

test('precompressed bundles retain content negotiation at both URLs', async () => {
  for (const url of ['/main-EXAMPLE.js', '/fr-ca/main-EXAMPLE.js']) {
    const plain = await request(url);
    assert.equal(plain.headers.get('content-encoding'), null, url);
    assert.match(plain.headers.get('vary'), /Accept-Encoding/i, url);
    const { headers, body } = await request(url, 'gzip');
    assert.equal(body, plain.body, url);
    assert.equal(headers.get('content-encoding'), 'gzip', url);
    assert.match(headers.get('vary'), /Accept-Encoding/i, url);
    assert.match(headers.get('cache-control'), /immutable/, url);
  }
});

test('missing static files return 404 locally without crossing locales', async () => {
  for (const url of ['/assets/missing.jpg', '/static-html/missing.htm', '/svg/missing.svg',
    '/missing.js', '/media/missing.woff2', '/de/assets/default-only.png', '/de/media/missing.woff2',
    '/other/favicon.ico']) {
    const { status, headers } = await request(url);
    assert.equal(status, 404, url);
    assert.equal(headers.get('cache-control'), null, url);
  }
});

for (const file of ['robots.txt', 'sitemap.txt']) {
  test(`/${file} serves the default locale with only no-store as its cache policy`, async () => {
    const { status, body, headers } = await request('/' + file);
    assert.equal(status, 200);
    assert.equal(body, 'fr-ca ' + file);
    assert.equal(headers.get('cache-control'), 'no-store');
    assert.equal(headers.get('expires'), null);
  });
}

test('dynamic routes keep their existing handling', async () => {
  for (const url of ['/', '/de/', '/de/about', '/collection/1/text?view=1', '/ebook/book.pdf']) {
    const { body, headers } = await request(url);
    assert.equal(body, 'backend ' + url);
    assert.equal(headers.get('cache-control'), null, url);
  }
});
