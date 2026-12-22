// Run with npm run test:image-metadata. Fixtures are independent of edition assets.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { generateImageMetadata } = require('../prebuild-generate-image-metadata');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'image-metadata-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return {
    root,
    images: path.join(root, 'public/assets/images'),
    output: path.join(root, 'src/project/data/image-metadata.generated.ts')
  };
}

test('indexes nested assets by public path and preserves separate thumbnail dimensions', async t => {
  const { root, images, output } = fixture(t);
  const covers = path.join(images, 'Böcker');
  fs.mkdirSync(covers, { recursive: true });
  fs.writeFileSync(path.join(covers, "A's cover.svg"), '<svg width="800" height="1200"/>');
  fs.writeFileSync(path.join(covers, "A's cover_thumb.svg"), '<svg width="160" height="230"/>');
  // JPEG header with orientation 6 and a 200 x 100 frame.
  fs.writeFileSync(path.join(images, 'rotated.JPG'), Buffer.from(
    'ffd8ffe1002245786966000049492a0008000000010012010300010000000600000000000000' +
    'ffc0001108006400c803012200021101031101ffd9', 'hex'
  ));
  fs.writeFileSync(path.join(images, 'notes.txt'), 'unrelated');
  fs.writeFileSync(path.join(root, 'public/other.svg'), '<svg width="80" height="120"/>');

  assert.equal(await generateImageMetadata(root), 3);
  assert.deepEqual(require(output).imageMetadata, {
    "assets/images/Böcker/A's cover.svg": { width: 800, height: 1200 },
    "assets/images/Böcker/A's cover_thumb.svg": { width: 160, height: 230 },
    'assets/images/rotated.JPG': { width: 100, height: 200 }
  });
  const source = fs.readFileSync(output, 'utf8');
  await generateImageMetadata(root);
  assert.equal(fs.readFileSync(output, 'utf8'), source);
});

test('skips unreadable images and removes stale dimensions on regeneration', async t => {
  const { root, images, output } = fixture(t);
  const warn = t.mock.method(console, 'warn', () => {});
  fs.mkdirSync(images, { recursive: true });
  const cover = path.join(images, 'cover.svg');
  fs.writeFileSync(cover, '<svg width="80" height="120"/>');
  fs.writeFileSync(path.join(images, 'invalid.webp'), 'broken image');
  assert.equal(await generateImageMetadata(root), 1);
  assert.match(warn.mock.calls[0].arguments[0], /invalid\.webp/);
  fs.unlinkSync(cover);
  assert.equal(await generateImageMetadata(root), 0);
  assert.deepEqual(require(output).imageMetadata, {});
});

test('emits an empty map for editions without an images directory', async t => {
  const { root, output } = fixture(t);
  assert.equal(await generateImageMetadata(root), 0);
  assert.deepEqual(require(output).imageMetadata, {});
});
