# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).



## Unreleased



## [4.3.1-production.1] – 2026-12-22

### Changed

- Update to base version [`4.3.1`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/4.3.1) from upstream, original repository. ([d231331](https://github.com/slsfi/vonwright-frontend/commit/d2313310d6cf2eb77e2dfb6fef5217efba073390))
- Nginx: set real IP from trusted upstream proxy. ([8062223](https://github.com/slsfi/vonwright-frontend/commit/8062223611fffe95031c014ec6b0ff8633f9e99f))
- Disable static collection menu generation. ([c10d234](https://github.com/slsfi/vonwright-frontend/commit/c10d2348404d667685725a4f9845999a63a08318))
- Lower SSR rate limit limit to 60 requests per minute. ([b7a7a07](https://github.com/slsfi/vonwright-frontend/commit/b7a7a074191441b1572820faad488199e9f285e7))



## [4.3.1] – 2026-12-22

### Changed

- Use `MediaCollectionImageApiResponse` to type the images returned by `getSingleMediaCollection()` and consumed by the media collection page. ([7a98477](https://github.com/slsfi/digital-edition-frontend-ng/commit/7a984773965dfeed633c7d7941fb92011677bc92))

### Fixed

- Extend footnote marker styling to footnote lists in v1 TEI styles. ([43975fc](https://github.com/slsfi/digital-edition-frontend-ng/commit/43975fc42d789a9a1ce3b6f88a4d6b7f9639bc08))
- Prevent footnote markers with trailing spaces from wrapping in Firefox in both v1 and v2 TEI footnote lists. ([ac3783e](https://github.com/slsfi/digital-edition-frontend-ng/commit/ac3783e23ecd3d89e3e981db33ed1ee9db432621))



## [4.3.0] – 2026-12-18

> [!NOTE]
> This minor release includes important security hardening for the nginx and Express servers.
>
> When merging this release, project forks should pay particular attention to these two items.
>
> - Retain their own `backendBaseURL`.
> - If using custom development launchers, replace `npm run generate-routes` with `npm run generate-build-data` in their `prestart` and `prestart:<locale>` scripts in `package.json` to enable automatic image dimensions during development.

### Added

- Custom CSS variable `--article-toc-level-2-font-weight` for setting the font weight of level 2 items in article table of contents. Defaults to bold. ([e2545e0](https://github.com/slsfi/digital-edition-frontend-ng/commit/e2545e0f9afb1e0696f2d1447b5154c5bfb05edb), [57b834c](https://github.com/slsfi/digital-edition-frontend-ng/commit/57b834c247b28bac7bec518fc5169da8fe00a313))
- A commented example in `nginx.conf` and [instructions for forwarding the client IP](docs/PROJECT-CUSTOMIZATION.md#client-ip-forwarding) from a trusted upstream proxy. The default proxy settings are unchanged. ([5fac7c1](https://github.com/slsfi/digital-edition-frontend-ng/commit/5fac7c15339388b6bd1ad563506c82ce4d3dc674))
- A plan for [HTTP method restrictions](docs/TODO.md#http-method-restrictions-in-v500) and [stricter proxy protocol handling](docs/TODO.md#x-forwarded-proto-handling-in-v500) in the next major release. ([60b904a](https://github.com/slsfi/digital-edition-frontend-ng/commit/60b904adeb1f194dd62ac34e4b8dfb7d58e39981))
- Three SSR smoke tests for `HtmlParserService` covering inline illustration visibility, caption and tooltip markup, and image paths for gallery illustrations and doodles in reading texts. ([e54feea](https://github.com/slsfi/digital-edition-frontend-ng/commit/e54feea3982a917d07ed628dc7be026c13f156bc))
- Proposals in [`docs/TODO.md`](docs/TODO.md#prebuilt-collection-tocs-and-dedicated-toc-pages) for prebuilding collection TOCs as hierarchical and flattened JSON, adding dedicated TOC pages and prerendering those pages after the UI redesign. ([f620717](https://github.com/slsfi/digital-edition-frontend-ng/commit/f6207170b985f91be6f4c451198f19f3c1d3630c))

### Changed

- Base app `backendBaseURL` changed to `https://topelius-api.sls.fi/digitaledition` in project config because `https://api.sls.fi` has been closed. Project forks must not adopt this change, but rather retain their configured `backendBaseURL`. ([9d218b7](https://github.com/slsfi/digital-edition-frontend-ng/commit/9d218b74fd766fdb653688c59589275c5a2b1533))
- Improve footnote marker styling in Markdown texts and collection introductions. ([968d074](https://github.com/slsfi/digital-edition-frontend-ng/commit/968d0747ff01fd0469b2aada710dfcdb873fc1f0), [e3922c8](https://github.com/slsfi/digital-edition-frontend-ng/commit/e3922c87b45b4f40a7253468a3ac2d4e8d6c954b))
- Let the content grid add columns on wide screens and fit four cards per row in a 900px home page grid. ([8363189](https://github.com/slsfi/digital-edition-frontend-ng/commit/8363189eda1c35ecbebe642b131dab858ec6e408))
- Reserve space for lazy-loaded content grid thumbnails using local image dimensions read at build time. ([f909860](https://github.com/slsfi/digital-edition-frontend-ng/commit/f909860b7d908b173378fd0b2e759d9474df41b6), [a39c5c3](https://github.com/slsfi/digital-edition-frontend-ng/commit/a39c5c31b735b61a9097860774e97f2c45714183))
  - Forks with custom development launchers should replace `npm run generate-routes` with `npm run generate-build-data` in their `prestart` and `prestart:<locale>` scripts in `package.json` to enable automatic image dimensions during development.
- Hide the nginx version in the `Server` header and nginx error pages, and disable Express's `X-Powered-By` response header. ([ada13f2](https://github.com/slsfi/digital-edition-frontend-ng/commit/ada13f23298f8cc1d18eb5a06bdb0dc281688149))
- Send `X-Content-Type-Options: nosniff` from nginx and Express to prevent MIME type sniffing. The updated `nginx.conf` requires nginx 1.29.3 or later for header inheritance. ([2f3243f](https://github.com/slsfi/digital-edition-frontend-ng/commit/2f3243f829013445c9861f3074e55782f724e6f3))
- Set `Referrer-Policy: strict-origin-when-cross-origin` in nginx and Express to keep page paths and query strings out of cross-origin referrers. ([6c1307d](https://github.com/slsfi/digital-edition-frontend-ng/commit/6c1307dc9a11456992c22e9d6f6c7b42b111c1a8))
- Mount the shared `browser-static` volume and `nginx.conf` read-only in the nginx container. The `web` container retains read-write access to `browser-static`. ([55564de](https://github.com/slsfi/digital-edition-frontend-ng/commit/55564de9a71a249f735517c71d9c9f9612e34847))
- Configure nginx to declare UTF-8 in the `Content-Type` header for HTML and other supported text responses. ([e4a9da6](https://github.com/slsfi/digital-edition-frontend-ng/commit/e4a9da6ab2ed4c6f15fd06144b37193390caa6c8))
- Enable `gzip_vary on` in nginx so caches distinguish compressed and uncompressed responses. Set `gzip_proxied any` to allow gzip for requests with a `Via` header regardless of cache policy. Remove the redundant `gzip_types text/html` line from `nginx.conf`. ([bc73513](https://github.com/slsfi/digital-edition-frontend-ng/commit/bc735137e3e9e2eba6e5a73edbcbe6d4145661f3))
- Stop adding the unused `X-NginX-Proxy` header to requests that nginx forwards to Express. ([2fb2a50](https://github.com/slsfi/digital-edition-frontend-ng/commit/2fb2a50cda091dbd3c4dc6a37f25ef0dff92d3cf))
- Simplify caching for `/robots.txt` and `/sitemap.txt` in nginx to a single `Cache-Control: no-store` header and remove the redundant `Expires` header. ([d341ff7](https://github.com/slsfi/digital-edition-frontend-ng/commit/d341ff7a591544c7db5baeff4d5cf3e535708afe))
- Cache `favicon.ico` for one day in both nginx and Express, with or without a locale prefix. ([f19de7b](https://github.com/slsfi/digital-edition-frontend-ng/commit/f19de7b86ea6f27a59fb83b5c479c828d73b7c17))
- Update `nginx` to 1.30.9. ([f93bff4](https://github.com/slsfi/digital-edition-frontend-ng/commit/f93bff44d47cc45e8d46757b95bb3043531b59bf))
- Deps: update `@angular/cli` to 22.3.2 and `@angular/core` to 22.3.4. ([2ac1210](https://github.com/slsfi/digital-edition-frontend-ng/commit/2ac12105ba23dbb3585cb2b89c2098bf1099823f), [8da4c86](https://github.com/slsfi/digital-edition-frontend-ng/commit/8da4c860cc020af487374e7b5a3ab659eaff18cd))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.1.1. ([8a00335](https://github.com/slsfi/digital-edition-frontend-ng/commit/8a0033592c772b5b9f1ee4261c17a6da14255bfe))
- Deps: update `domutils` to 4.1.2. ([dca775f](https://github.com/slsfi/digital-edition-frontend-ng/commit/dca775fc504049fbe7818e8b7f020bef17d0b972))
- Deps: update `express-rate-limit` to 8.7.6. ([4c55d90](https://github.com/slsfi/digital-edition-frontend-ng/commit/4c55d909d66d094b6a7395f42d1a12ea858cf66a))
- Deps: update `marked` to 18.4.2. ([debc113](https://github.com/slsfi/digital-edition-frontend-ng/commit/debc11360e700b53d6739aa95b52ca9361abb089))
- Deps (dev): update `@types/node` to 24.19.5. ([939f9c0](https://github.com/slsfi/digital-edition-frontend-ng/commit/939f9c04bfd7850299dc12715e00388beb1e0a83))
- Deps (dev): update `jsdom` to 31.3.0. ([06e793e](https://github.com/slsfi/digital-edition-frontend-ng/commit/06e793e45761060c7e600be728100ac32069f5e2))
- Deps: update transitive dependencies. ([c4f8ebd](https://github.com/slsfi/digital-edition-frontend-ng/commit/c4f8ebdf066509868522fa9c3a5f1ffd5641b3f6))

### Fixed

- Add top margin to dateline preceded by byline in hgroup in TEI v2 styles. ([6ddeb30](https://github.com/slsfi/digital-edition-frontend-ng/commit/6ddeb301166182657f83945824b7342d81bdf2be))
- Prevent Express's default error handler from exposing stack traces in production SSR builds when `NODE_ENV` is unset or set to a non-production value. ([c455a61](https://github.com/slsfi/digital-edition-frontend-ng/commit/c455a618d0d0255fea4ed6694a1cbf87a79aeacc))
- Fix nginx 404s for unprefixed font URLs under `/media/` and apply the same cache policies to static assets, bundles and fonts with or without a locale prefix. ([35de742](https://github.com/slsfi/digital-edition-frontend-ng/commit/35de74224d9fb3b704a22e6d40e3c1ac7b950845))
- Return 404 directly from Express for missing JavaScript and CSS files and all missing files under `/assets/` and `/svg/`, avoiding Angular rendering and SSR rate-limit usage. ([0baf090](https://github.com/slsfi/digital-edition-frontend-ng/commit/0baf090e047fe42c3cbebdd80aac5deef6e13bbd))
- Limit Express's one-year cache to JavaScript, CSS and font files at the browser root or directly under `media/`. Cache files under `/svg/` for one day and use Express's default revalidation policy for other files without a specific cache rule. ([c012a5e](https://github.com/slsfi/digital-edition-frontend-ng/commit/c012a5e506bcb2cf0eb7f2ee9206877f3edbf478), [f19de7b](https://github.com/slsfi/digital-edition-frontend-ng/commit/f19de7b86ea6f27a59fb83b5c479c828d73b7c17))
- Return HTTP 400 instead of 500 when Angular rejects a malformed path, host or protocol while converting an incoming SSR request. ([cce3454](https://github.com/slsfi/digital-edition-frontend-ng/commit/cce345468648845c13f8044127c0fca259d91e84))
- Fall back to the default one-minute SSR rate-limit window when `SSR_RATE_LIMIT_WINDOW_MS` exceeds Node's timer maximum of `2147483647` milliseconds. ([ad8c8e8](https://github.com/slsfi/digital-edition-frontend-ng/commit/ad8c8e8508c213f252abfbe92543aa8cf796a7f7))



## [4.2.3-production.1] – 2026-12-04

### Changed

- Update to base version [`4.2.3`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/4.2.3) from upstream, original repository. ([cfab500](https://github.com/slsfi/topelius-frontend/commit/cfab500c5137cba41ba1344b08d7942ec9c703ed))
- Change backend API to `https://vonwright-api.sls.fi/digitaledition`. ([c15ae31](https://github.com/slsfi/topelius-frontend/commit/c15ae31a80fca276c3ab01bd4c2bed6eacef42d1))



## [4.2.3] – 2026-12-04

### Changed

- Deps: update `@angular/core` to 22.3.2. ([4aa9332](https://github.com/slsfi/digital-edition-frontend-ng/commit/4aa933248585352b0833bcc582eab2d8ddf5b290))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.15. ([1753f8a](https://github.com/slsfi/digital-edition-frontend-ng/commit/1753f8a4dbe9112dd64692e06307ecd3e9b80e00))
- Deps: update `dom-serializer` to 3.2.0. ([bb56977](https://github.com/slsfi/digital-edition-frontend-ng/commit/bb56977d6011221579a11fd6f4828017bc70d981))
- Deps: update `domutils` to 4.1.1. ([637d63f](https://github.com/slsfi/digital-edition-frontend-ng/commit/637d63fde5f1dd227162c76039f349f9a3b144a1))
- Deps: update `marked` to 18.4.0. ([e59a7b3](https://github.com/slsfi/digital-edition-frontend-ng/commit/e59a7b308afcbb5730bd01e33156686f168197a5))
- Deps: update transitive dependencies. ([97b6004](https://github.com/slsfi/digital-edition-frontend-ng/commit/97b60041ec1b375c2501c884cf420eda00acfcde))



## [4.2.2] – 2026-11-25

### Changed

- Update `nginx` to 1.30.8. ([75a21dd](https://github.com/slsfi/digital-edition-frontend-ng/commit/75a21dd067b5fd1aaff6893004e28f2e1a8eb77e))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.13. ([90cbeb2](https://github.com/slsfi/digital-edition-frontend-ng/commit/90cbeb287d8eeb10cb37a2c9fa0b2b4afd58ff62))
- Deps: update `marked` to 18.3.0. ([60cac81](https://github.com/slsfi/digital-edition-frontend-ng/commit/60cac8190cbbf38917a9b97fcc50b8d3d9b5c39d))
- Deps (dev): update `@types/node` to 24.19.4. ([7bc8a85](https://github.com/slsfi/digital-edition-frontend-ng/commit/7bc8a853f446e286c5d8358e8c405985272566a3), [6360faf](https://github.com/slsfi/digital-edition-frontend-ng/commit/6360faf9eeb6e562d60259efb0f9b3544972159f))
- Deps (dev): update `vitest` to 5.1.2. ([9940131](https://github.com/slsfi/digital-edition-frontend-ng/commit/9940131a9152f52e0286ad5b9968624fd0cb6ba0))

### Fixed

- Show the current footnote in tooltips and info overlays when different texts or columns reuse a footnote ID. ([73521f7](https://github.com/slsfi/digital-edition-frontend-ng/commit/73521f74551287fa2844af0cf83038ad364f6b42))
- Use the current person reference's uncertainty and historical figure labels in tooltips. ([1ea3f32](https://github.com/slsfi/digital-edition-frontend-ng/commit/1ea3f3261d0ad51ad69dbc2377f5f42dfc4083cb))
- Add example of customising `--article-blockquote-accent-rgb` in `global-overrides.scss`. ([616f127](https://github.com/slsfi/digital-edition-frontend-ng/commit/616f12770216bab4db7ac139fbd9fe66fdd978c5))



## [4.2.1-production.1] – 2026-11-23

### Changed

- Update to base version [`4.2.1`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/4.2.1) from upstream, original repository. ([d216920](https://github.com/slsfi/vonwright-frontend/commit/d2169202f1f65e102628ee17235333c9419c28c4))



## [4.2.1] – 2026-11-20

### Changed

- Update `nginx` to 1.30.7. ([6cc2999](https://github.com/slsfi/digital-edition-frontend-ng/commit/6cc2999ce819c0c9defefea1a06f5161c9bc50e2))
- Upgrade `actions/github-script` to v9 in the Docker build and push workflow. ([60be1dd](https://github.com/slsfi/digital-edition-frontend-ng/commit/60be1ddcaed472e11048f526a5ffdb62d09b27b8))
- Deps: update `@angular/cli` and `@angular/core` to 22.3.0. ([ac88fe4](https://github.com/slsfi/digital-edition-frontend-ng/commit/ac88fe4b07902d04430525ee0a0ab5786fe16e14))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.12. ([2c0315f](https://github.com/slsfi/digital-edition-frontend-ng/commit/2c0315f5b6d11709160c595ab90954b6f2c31a8f), [9b8b236](https://github.com/slsfi/digital-edition-frontend-ng/commit/9b8b2368c7736e52b47dc401ef8972e566aa7e07))
- Deps: update `express-rate-limit` to 8.7.5. ([17efcb2](https://github.com/slsfi/digital-edition-frontend-ng/commit/17efcb272dfdd9ab2e577c235e97b5a472a70388))
- Deps: update `ionicons` to 8.1.1. ([c96e80b](https://github.com/slsfi/digital-edition-frontend-ng/commit/c96e80b10f747a28c53218c1a89f92adb5a53948))
- Deps: update `marked` to 18.2.1. ([2a97121](https://github.com/slsfi/digital-edition-frontend-ng/commit/2a971212733a7812c629c1c511c232d6553cc909))
- Deps (dev): update `jsdom` to 31.0.1. ([442a7e5](https://github.com/slsfi/digital-edition-frontend-ng/commit/442a7e5a4049f1b2e749b9a8e3723f4e5357f6bb))
- Deps (dev): update `vitest` to 5.1.1. ([66a9f7b](https://github.com/slsfi/digital-edition-frontend-ng/commit/66a9f7b88c9800492e953f9fa55959a1ee57ce00))
- Deps: update transitive dependencies. ([f80e060](https://github.com/slsfi/digital-edition-frontend-ng/commit/f80e060a35f4aed0f14ebb999dc80b64c33ebbe1))



## [4.2.0] – 2026-11-07

### Added

- CSS variable `--article-blockquote-accent-rgb` to adjust the left border colour of blockquotes on article pages. ([60d736f](https://github.com/slsfi/digital-edition-frontend-ng/commit/60d736f12cd446c72dfdb73aa5d84cf1f68357ee))

### Changed

- Improve styling of headings, blockquotes and TOC of Markdown-based text, especially on article pages. ([60d736f](https://github.com/slsfi/digital-edition-frontend-ng/commit/60d736f12cd446c72dfdb73aa5d84cf1f68357ee))
- Deps: update `@angular/cli` to 22.2.6 and `@angular/core` to 22.2.5. ([da66ff0](https://github.com/slsfi/digital-edition-frontend-ng/commit/da66ff009bbe8b9fc63c4155675de86dae21a05e))
- Deps (dev): update `jsdom` to 31.0.0. ([c1c9f5d](https://github.com/slsfi/digital-edition-frontend-ng/commit/c1c9f5d96a58be07468c43133bb0a8be4999ca99))
- Deps: update transitive dependencies. ([3519eaf](https://github.com/slsfi/digital-edition-frontend-ng/commit/3519eaf69eace5ffc4d82f33ab09731f913e090d))

### Fixed

- Image aspect ratio in Markdown-based text when image height and width are defined. ([559257f](https://github.com/slsfi/digital-edition-frontend-ng/commit/559257fb8cc599a048fd3181055e7c4fd65fd1ef))



## [4.1.1] – 2026-11-03

### Changed

- Deps: update `@angular/cli` to 22.2.5 and `@angular/core` to 22.2.4. ([a97f0e9](https://github.com/slsfi/digital-edition-frontend-ng/commit/a97f0e9044a281533f6252427b3ed62b1c50a714))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.10. ([e33dd2d](https://github.com/slsfi/digital-edition-frontend-ng/commit/e33dd2d76cb53e597ec52648ec0b69c2ef3f67b7))
- Deps: update `express-rate-limit` to 8.7.3. ([ffc9dab](https://github.com/slsfi/digital-edition-frontend-ng/commit/ffc9dab35c60922d8b5abb8dd0bf1f2ff8d0310d))
- Deps: update `marked` to 18.1.3. ([059b12f](https://github.com/slsfi/digital-edition-frontend-ng/commit/059b12f192396c2dcbefe20295e3dd151575d08f))
- Deps: update `tslib` to 2.9.1. ([187f1eb](https://github.com/slsfi/digital-edition-frontend-ng/commit/187f1eb1a90d172a1d028744e9dcc4da214e5105))
- Deps (dev): update `vitest` to 5.1.0. ([faf0201](https://github.com/slsfi/digital-edition-frontend-ng/commit/faf0201e521953c67df48f7813a1e4dbfb05a53c))
- Deps: update transitive dependencies. ([f8187a3](https://github.com/slsfi/digital-edition-frontend-ng/commit/f8187a3a8dcd42a4283e43dd94b13b3c7711ae1f))



## [4.1.0-production.1] – 2026-10-23

### Changed

- Update to base version [`4.1.0`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/4.1.0) from upstream, original repository. ([bf04039](https://github.com/slsfi/vonwright-frontend/commit/bf04039d4cd55a0aad8689791e068005ab88f44e))
- Enable static, localized collection cover metadata. ([d8c379c](https://github.com/slsfi/vonwright-frontend/commit/d8c379c1a14bd127163dba7cb17da710a228281e))



## [4.1.0] – 2026-10-23

### Added

- Optional static, localized collection cover metadata for the content grid and collection cover pages. Enable `collections.useStaticCoverData` in `src/project/config.ts`; populate `src/project/data/collection-covers.ts` with `npm run generate-collection-covers` (Topelius sample included). See the [setup and migration instructions](docs/PROJECT-CUSTOMIZATION.md#static-collection-covers). Backend fetching remains the default; it and the flag will be removed in a future major version. ([58f30cb](https://github.com/slsfi/digital-edition-frontend-ng/commit/58f30cbe74758b9154357c5b29ba5c8a68cd8c9f))

### Changed

- Docker/GitHub Actions: add [release image rebuilds](docs/DEPLOYMENT.md#rebuild-an-existing-release-image) and update Alpine packages at build time. Build releases and prereleases on publication instead of tag pushes, and align Docker's `latest` tag with GitHub's designated latest release. ([f1f47f3](https://github.com/slsfi/digital-edition-frontend-ng/commit/f1f47f362b15876bdcf5dff8d3838701e8c6d665))
- Docker: show Alpine, Node.js, and npm versions in separate build-log steps. ([6c62b88](https://github.com/slsfi/digital-edition-frontend-ng/commit/6c62b88b76706f67ef635799678bc6800ea8f7d5), [fbd69c6](https://github.com/slsfi/digital-edition-frontend-ng/commit/fbd69c69851117ba5e8d4dabc5fbd8fb2fa16985))
- SSR benchmark: add configurable request delays, defaulting to two seconds, to reduce server load. ([5258e6d](https://github.com/slsfi/digital-edition-frontend-ng/commit/5258e6d7830237182a0f133e5010970d0fc03e57))
- Prebuild: increase collection ToC retries, support compressed responses, and disable request timeouts in sitemap and static collection-menu generation. ([0efa241](https://github.com/slsfi/digital-edition-frontend-ng/commit/0efa2413ddf8b05fe33a1885e4caa7aab0636304), [51d49d9](https://github.com/slsfi/digital-edition-frontend-ng/commit/51d49d9ce4e379b694cbd6f6a50f91cceb034497))
- Update `nginx` to 1.30.6. ([33f7eeb](https://github.com/slsfi/digital-edition-frontend-ng/commit/33f7eebfdef25c111cd8b4e79a95281f3e59087d))
- Deps: update `@angular/cli` to 22.2.4. ([8bc5a82](https://github.com/slsfi/digital-edition-frontend-ng/commit/8bc5a82325885360077eb16ea6ade2af120ea0fb))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.9. ([80ee4fb](https://github.com/slsfi/digital-edition-frontend-ng/commit/80ee4fbed2928dd0e2e1884128088c164ade78e5))
- Deps (dev): update `ng-extract-i18n-merge` to 3.5.0. ([9a7df02](https://github.com/slsfi/digital-edition-frontend-ng/commit/9a7df02548536f7e7a8e0f7abf1a7b9f8ca65e39))
- Deps: update transitive dependencies. ([cad6e2a](https://github.com/slsfi/digital-edition-frontend-ng/commit/cad6e2ad30f16440f94ac173d84950d8924f0a64))

### Fixed

- v4 breaking changes documentation on content-page introductions and `src/assets` subfolders that are not automatically relocated. ([197ace9](https://github.com/slsfi/digital-edition-frontend-ng/commit/197ace975c10b6b0dbe0a511a844a1ece50630d2))



## [4.0.0-production.1] – 2026-10-20

### Changed

- Update to base version [`4.0.0`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/4.0.0) from upstream, original repository. ([2983700](https://github.com/slsfi/vonwright-frontend/commit/298370037eb96572019eaa69147163db829a7863), [3dccfab](https://github.com/slsfi/vonwright-frontend/commit/3dccfab8979f2052318beaf735736b21eab01514))



## [4.0.0] – 2026-10-16

### BREAKING CHANGES

- Build/SSR: replace separate browser/server builds with the integrated Angular application builder. The production server entry is now `dist/app/server/server.mjs`, and the development server runs SSR.
- Project files: move edition configuration and style overrides to `src/project/`, rename `src/global.scss` to `src/styles.scss`, and move static assets, crawler documents, and generated HTML to `public/`.
- Test tooling: replace Jasmine/Karma with Vitest and jsdom; fork-owned specs and CI commands must be converted.
- SSR proxy trust: require both the configured hop limit and trusted proxy addresses. Review the settings against the deployment's proxy chain.
- Defaults for config options `collections.addTEIClassNames` and `collections.replaceImageAssetsPaths` changed to `false`, and `page.foreword.showURNButton` and `page.title.showURNButton` changed to `true`.
- Main side menu: enabled indices now appear under a collapsible localized group, including a single index, consistent with article grouping. The new `component.mainSideMenu.ungroupIndices` option defaults to `false` even when omitted; set it to `true` to retain separate root-level index links. Both modes use one menu block at the first enabled index flag's position, preserving the configured index order within that block.
- Main side menu: the grouped article wrapper now uses the `MainSideMenu.Articles` interface translation instead of the backend article-root title. Move any custom wrapper wording into the translation target for each locale.
- The page-not-found page no longer fetches its message from backend Markdown (node ID `{language}-404`), but from localized interface text instead.
- The content page no longer fetches its introduction from backend Markdown (node ID `{language}-02`). Move any custom introduction to the `Content.Introduction` translation target; it is empty by default.

See the [v4 breaking changes and fork migration notes](docs/breaking-changes/v4.md) for the required fork changes.

### Added

- Config: add `app.ssr.trustedProxyAddresses` to configure trusted proxy IP addresses and ranges alongside `app.ssr.trustProxyHops`. An empty array disables proxy trust. ([1d59359](https://github.com/slsfi/digital-edition-frontend-ng/commit/1d5935973c189113a1340d0ce94109bb9b4a6fb1))
- Config: add `page.ebook.showURNButton` (boolean, defaults to `false`) to show the reference button on ebook pages. ([c7296c3](https://github.com/slsfi/digital-edition-frontend-ng/commit/c7296c317f769fc6ce91ad0a735767ebb9007e3c))
- Config: add `component.mainSideMenu.ungroupIndices` (boolean, defaults to `false`) to keep enabled index links separate in the main side menu. ([d03392d](https://github.com/slsfi/digital-edition-frontend-ng/commit/d03392d6a79e77b4a5c7c87638ce3c5c2ae8d1ae))
- Testing: add `test:ssr:docker` to check SSR memory usage in local and published Docker images. ([d5ba887](https://github.com/slsfi/digital-edition-frontend-ng/commit/d5ba887b84fabd705feaa64260af4b0322177549))
- Docs: add guidance on [project customization](docs/PROJECT-CUSTOMIZATION.md) and [configuration](docs/CONFIGURATION.md), and [breaking changes between major versions](docs/breaking-changes/README.md). ([0b64b1e](https://github.com/slsfi/digital-edition-frontend-ng/commit/0b64b1e91868b5f4f687a5124cb5b8044d6efa49))

### Changed

- Angular modernization: complete the Angular application-builder and Vitest migration, reorganize project files and public assets, and update documentation. See the [migration plan](docs/migrations/completed/angular-22-modernization/STAGE-2-APPLICATION-BUILDER.md). ([782ea3d](https://github.com/slsfi/digital-edition-frontend-ng/commit/782ea3d379d3a493470151494fdc8896292b842e), [e8470f1](https://github.com/slsfi/digital-edition-frontend-ng/commit/e8470f1db619c28b62c293af762348101345873f), [6c89cb0](https://github.com/slsfi/digital-edition-frontend-ng/commit/6c89cb04c4d0a3115551d9274a8cae76fbba61b7), [0b24937](https://github.com/slsfi/digital-edition-frontend-ng/commit/0b2493752020cc1509f76f83005f967bc1b43a43), [484b8ed](https://github.com/slsfi/digital-edition-frontend-ng/commit/484b8ed9e2c4e0b3c9491a3367ae5ccf464055e1), [7db7e74](https://github.com/slsfi/digital-edition-frontend-ng/commit/7db7e74334957d3ae8943e0cd9bf7f58de1bc634), [b491f4d](https://github.com/slsfi/digital-edition-frontend-ng/commit/b491f4da6b3678de0618e667808777ad76d02ff9), [3ff7c6c](https://github.com/slsfi/digital-edition-frontend-ng/commit/3ff7c6c77b86f119044a6ed90498d8278960f0d7), [1d59359](https://github.com/slsfi/digital-edition-frontend-ng/commit/1d5935973c189113a1340d0ce94109bb9b4a6fb1), [7756999](https://github.com/slsfi/digital-edition-frontend-ng/commit/775699938d0084a5dd23bbf873b26b05cd6d630c), [395f128](https://github.com/slsfi/digital-edition-frontend-ng/commit/395f1282d53c9dfdcb1f1eacbdfeb378f25ba632), [546443b](https://github.com/slsfi/digital-edition-frontend-ng/commit/546443b0716604c3a9078147ecb59945cd4b6863), [8a5b12b](https://github.com/slsfi/digital-edition-frontend-ng/commit/8a5b12bde0c5dcc24d6aee19da8675e61ac41439), [27392fa](https://github.com/slsfi/digital-edition-frontend-ng/commit/27392fa43041ecad9e7c761b14b96c4085d8433f), [0931896](https://github.com/slsfi/digital-edition-frontend-ng/commit/0931896c50b90b1f41cc31cde8b138cf15291d09), [1fe50d2](https://github.com/slsfi/digital-edition-frontend-ng/commit/1fe50d2f05d3148e1e55191b8962e6d2babe5301), [ec33708](https://github.com/slsfi/digital-edition-frontend-ng/commit/ec33708fd70c58bf6aa16ce138ff546c8bd2d9be), [60bf669](https://github.com/slsfi/digital-edition-frontend-ng/commit/60bf669806ef5ec7f0a475021d51838d24a5e956), [c86fe39](https://github.com/slsfi/digital-edition-frontend-ng/commit/c86fe3992d8a7f365a9f986cddd6266c0ed43b95), [0b64b1e](https://github.com/slsfi/digital-edition-frontend-ng/commit/0b64b1e91868b5f4f687a5124cb5b8044d6efa49))
- Build: align TypeScript configuration with the Angular toolchain, enable isolated compilation, consolidate shared diagnostics, and reference the application and test configurations from the root configuration. ([63fde92](https://github.com/slsfi/digital-edition-frontend-ng/commit/63fde92aae6d7d1ef0f801975d0814d393949ac3))
- Docker: centralize the Node base image tag in `Dockerfile`; the GitHub Actions workflow uses its default and refreshes base images through Buildx's `pull: true` setting. ([d86957d](https://github.com/slsfi/digital-edition-frontend-ng/commit/d86957d6a1df472cab6c79a3f1fce82dfdfb4287))
- Config defaults. ([8fedd76](https://github.com/slsfi/digital-edition-frontend-ng/commit/8fedd7633e90393499454edc2aebbddf577278ff))
- Docs: record route-prerendering findings and implementation requirements in [docs/TODO.md](docs/TODO.md#route-prerendering-after-the-redesign), including the decision to postpone the feature until the UI redesign resolves device-dependent layouts. ([9aa2524](https://github.com/slsfi/digital-edition-frontend-ng/commit/9aa2524c4a446e42474abdb53a8bd2cbcb535f0f))
- Page not found: use localized interface text. ([df60f07](https://github.com/slsfi/digital-edition-frontend-ng/commit/df60f07f1c60d580fbe44a43d5fb3ffe8bc55b46))
- Content: use optional localized HTML above the content grid. ([f5eee68](https://github.com/slsfi/digital-edition-frontend-ng/commit/f5eee68fd028761e26fec6df09ea1f9b8d200dc3))
- Menu: use localized interface text for grouped article wrapper. ([7a58598](https://github.com/slsfi/digital-edition-frontend-ng/commit/7a58598259633f11612e61965925488ba277fab3))
- Angular services: migrate from `@Injectable` to `@Service`, preserving automatic root provisioning and explicit browser/server provider selection. ([99ff91e](https://github.com/slsfi/digital-edition-frontend-ng/commit/99ff91e140e1967bef39eb36518e1d3cda0be734))
- TypeScript: enable strict property initialization and initialize content observables when their components are constructed. ([35bfb2d](https://github.com/slsfi/digital-edition-frontend-ng/commit/35bfb2d10f6dc2f60d0bc0e8e3bc4a32805ab0da))
- TypeScript: use standard ES2022 class-field initialization by removing the legacy `useDefineForClassFields: false` override. ([f87c1af](https://github.com/slsfi/digital-edition-frontend-ng/commit/f87c1afec9bda1e74d777ff63c20916b88a94f67))
- TypeScript/Angular: remove redundant compiler settings; retain strict type and template checking, filename casing checks, bundler resolution, and JSON-module support through toolchain defaults. Explicitly retain declaration-file checking with `skipLibCheck: false`. ([49f3565](https://github.com/slsfi/digital-edition-frontend-ng/commit/49f3565b27a84b4c24f7343a7f615e20e489ccfb))
- Angular templates: remove explicit suppression of nullish-coalescing and optional-chain diagnostics, and redundant optional chains from guarded named-entity modal data. ([f2b9de7](https://github.com/slsfi/digital-edition-frontend-ng/commit/f2b9de7fd77bc721519c9f555ff9fcb23640aa20))
- Deps: update `@angular/core` and `@angular/cli` to 22.2.3. ([2d5f121](https://github.com/slsfi/digital-edition-frontend-ng/commit/2d5f12143463bdc6bdf0106cfa77b427dae05d58), [d45ec1c](https://github.com/slsfi/digital-edition-frontend-ng/commit/d45ec1c992fbd4edf4dfa25db691a692246fe59e))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.8. ([1be51ed](https://github.com/slsfi/digital-edition-frontend-ng/commit/1be51ed55743b6c1a207af8394ebbaf72dd20146), [3025709](https://github.com/slsfi/digital-edition-frontend-ng/commit/30257090fc238fd6eff04391f0dfffbfebf041cd))
- Deps: update `express` to 5.3.0. ([bbee6f7](https://github.com/slsfi/digital-edition-frontend-ng/commit/bbee6f7937e3c8d1f7d613f8b18756430dc7a982))
- Deps: update `express-rate-limit` to 8.7.1. ([a77fe00](https://github.com/slsfi/digital-edition-frontend-ng/commit/a77fe0000d2352ca6a83f2e04ba809a444a2b180))
- Deps: update `marked` to 18.1.1. ([8d9cc0c](https://github.com/slsfi/digital-edition-frontend-ng/commit/8d9cc0c54dbaba73e8ec805361241264b6cad364))
- Deps (dev): update `@types/node` to 24.19.2. ([6ab39b8](https://github.com/slsfi/digital-edition-frontend-ng/commit/6ab39b831ac5dc21840a5f65dd7cfc9e7a93a430))
- Deps (dev): update `jsdom` to 30.1.3. ([ebc40c6](https://github.com/slsfi/digital-edition-frontend-ng/commit/ebc40c699a78e909e5dbae11c5c4532cdb383c1d))
- Deps (dev): update `vitest` to 5.0.5. ([c74c76e](https://github.com/slsfi/digital-edition-frontend-ng/commit/c74c76e05934e24fde17b3cebd83226c8c381357), [cea7745](https://github.com/slsfi/digital-edition-frontend-ng/commit/cea7745140d5b74b238b1b554779422baf543509))
- Deps: update transitive dependencies. ([aa7723e](https://github.com/slsfi/digital-edition-frontend-ng/commit/aa7723e38d2fbb456eb1573aa12558db3e00ebd9))

### Fixed

- Pdf-viewer: broaden error message if the PDF can't be displayed. ([3f4968b](https://github.com/slsfi/digital-edition-frontend-ng/commit/3f4968b048d3bc89f6f7cc96129cbeaaa6f730a2))
- Config: make omitted settings use consistent fallbacks for default-language selection, search routes, home-banner metadata, manuscript print titles, and introduction display options. ([5c6e72b](https://github.com/slsfi/digital-edition-frontend-ng/commit/5c6e72b60c1f0296befb669bddfc7995426af37f))
- Ebook: return HTTP 301 for legacy `/ebook/{filename}.{extension}` routes, redirecting to the current `/ebook/{extension}/{filename}` format. ([8249246](https://github.com/slsfi/digital-edition-frontend-ng/commit/824924675de56a620eca51cf6ff3886dbe46e060))
- Tests: provide complete runtime translation dictionaries for main side menu and content page fixtures, and check that translated rendering emits no warnings. ([b2ea064](https://github.com/slsfi/digital-edition-frontend-ng/commit/b2ea064a86a903b8353f54aebf23348ab36ae5ca))



## [3.1.1-production.1] – 2026-10-05

### Changed

- Update to base version [`3.1.1`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/3.1.1) from upstream, original repository. ([db99068](https://github.com/slsfi/vonwright-frontend/commit/db99068c68a21a298b3dde3fc0f2e18bf37fbca4))



## [3.1.1] – 2026-10-02

> [!NOTE]
> This patch release fixes an SSR memory leak in Ionic, present since v2.7.8.

### Changed

- Prebuild: optimise static collection-menu generation by fetching and flattening shared non-multilingual collection data only once, and give failed TOC requests three retries with incremental cooldowns. ([61ff9fb](https://github.com/slsfi/digital-edition-frontend-ng/commit/61ff9fb5d5f091a13362981fad48339f8c9fdec9))
- Disable Dependabot's default cooldown period for version updates. ([5bc6070](https://github.com/slsfi/digital-edition-frontend-ng/commit/5bc6070e41b29273a31d1697718c2e27e6fe3a7c))
- Deps: update `@angular/core` and `@angular/cli` to 22.2.1. ([8ae1728](https://github.com/slsfi/digital-edition-frontend-ng/commit/8ae17287d5d10ad84b6e2c1060a79b9c82680d53))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.6. ([298619f](https://github.com/slsfi/digital-edition-frontend-ng/commit/298619f56bc1fb9e6b0583a506df7f42b713a1e2))
- Deps: update `marked` to 18.0.14. ([3613d00](https://github.com/slsfi/digital-edition-frontend-ng/commit/3613d002eb0ea828e1d08bc59c6561f6d2dbaef6))
- Deps (dev): update `@types/node` to 24.19.1. ([406dbb0](https://github.com/slsfi/digital-edition-frontend-ng/commit/406dbb007f911505f7577e5c4b2624bb1a592b80))
- Deps: update transitive dependencies. ([46f4194](https://github.com/slsfi/digital-edition-frontend-ng/commit/46f41946ab69fcee34864181429b3bdeac5a92f3))

### Fixed

- html-parser: declare DOM dependencies and import `isTag` from `domhandler`. ([9ce0ec2](https://github.com/slsfi/digital-edition-frontend-ng/commit/9ce0ec2dc6844583d723b7ca673f174c751fe26a))



## [3.1.0] – 2026-09-21

> [!NOTE]
> This minor release migrates the app to Angular and Ionic standalone APIs and to zoneless change detection. It should remain compatible with most forks: configuration, routing behavior, theming contracts, HTML, CSS, build commands, deployment, and the output layout are unchanged. Forks with custom Angular components, application NgModules, routing or bootstrap code, or code that relies on Zone.js-driven change detection should review and adapt those customizations for the standalone zoneless architecture.
>
> **Action required for forks with custom icons:** Ionicons referenced by name are now registered centrally in [`src/ionicons-polyfill.ts`](src/ionicons-polyfill.ts). If a fork uses icons beyond the base app's set, import each additional icon and include it in the file's `addIcons()` call.

### Added

- Tests: routing and bootstrap regression coverage. ([003e309](https://github.com/slsfi/digital-edition-frontend-ng/commit/003e309f185851261f638d5522d8f23955fe1565))
- Docs: document the standalone zoneless browser/SSR architecture, record its migration plan as completed for 3.1.0, and add an overview with a planned application-builder and Vitest migration. ([fe12749](https://github.com/slsfi/digital-edition-frontend-ng/commit/fe1274909d4a6c541e7c8e3a400ed0ca7d9e2479), [553d317](https://github.com/slsfi/digital-edition-frontend-ng/commit/553d3178c285394e37409df651f60b6d212d2c3d), [524814c](https://github.com/slsfi/digital-edition-frontend-ng/commit/524814c24b69c16d33d1d54de5f5cd72167dc294))
- Docs: theming guidance. ([86c04a7](https://github.com/slsfi/digital-edition-frontend-ng/commit/86c04a7ef6be67df0afc98e5f983c87bdbf66c8d))

### Changed

- Convert page components to standalone behind compatibility NgModules. ([303c4bb](https://github.com/slsfi/digital-edition-frontend-ng/commit/303c4bbe06cdf03f3549e6a6d9bdac4b4895562f))
- Use standalone components for routes. ([091e94f](https://github.com/slsfi/digital-edition-frontend-ng/commit/091e94f15204c2cb9128ad65f0f89d5c20a25511))
- Complete the standalone browser and SSR bootstrap migration, replace the remaining `IonicModule` imports with standalone Ionic components, and register application icons centrally before browser and test bootstrap. ([e9b9f71](https://github.com/slsfi/digital-edition-frontend-ng/commit/e9b9f71a46f66593129bad52c8a58cfb0a58630c))
- Tests: run Angular tests without Zone.js. ([cb630d3](https://github.com/slsfi/digital-edition-frontend-ng/commit/cb630d3f1ef67dcfa9c1e81d8643754b1075e9e5))
- Make application shell, authentication UI, shared UI, content pages, index page, media collection page, search page, collection front matter, collection introduction, and collection text views zoneless-safe. ([62ef103](https://github.com/slsfi/digital-edition-frontend-ng/commit/62ef103ee0a4af51c54a30747b5d3cd93a621d08), [8e4f926](https://github.com/slsfi/digital-edition-frontend-ng/commit/8e4f9263042672beec7d78aee62356292ae6372f), [da243fe](https://github.com/slsfi/digital-edition-frontend-ng/commit/da243fe6730ca6edac1b2e4492fa1881d24dc0ea), [76c105e](https://github.com/slsfi/digital-edition-frontend-ng/commit/76c105e3e05124411747b0293ae5fb1ae61bf7fa), [38f8dce](https://github.com/slsfi/digital-edition-frontend-ng/commit/38f8dce1876d78e584998ee1686b98a58ecaba06), [0ee5ae8](https://github.com/slsfi/digital-edition-frontend-ng/commit/0ee5ae8527161736a556030ab2407d9619572908), [1cdd88e](https://github.com/slsfi/digital-edition-frontend-ng/commit/1cdd88e51577492e253f2688a9606493cbce80f3))
- Enable Angular's default zoneless change detection throughout the application. ([1e6321c](https://github.com/slsfi/digital-edition-frontend-ng/commit/1e6321cc8635f85b875e0c2bd1d9a2e3877a670a))
- Move authentication guidance and cross-cutting future work from the development notes into dedicated [`docs/AUTHENTICATION.md`](docs/AUTHENTICATION.md) and [`docs/TODO.md`](docs/TODO.md) documents. ([39586e4](https://github.com/slsfi/digital-edition-frontend-ng/commit/39586e42a7660101676c3bbb1be524967f402b01), [79f1698](https://github.com/slsfi/digital-edition-frontend-ng/commit/79f169856bd9b56f6c3cc54c902514730f63cf0d))
- Update `nginx` to 1.30.5. ([5a3b43d](https://github.com/slsfi/digital-edition-frontend-ng/commit/5a3b43de632a78be2f5e23e953349220c5760226))
- Deps: update `@angular/core` to 22.1.7 and `@angular/cli` to 22.1.8. ([de4bacd](https://github.com/slsfi/digital-edition-frontend-ng/commit/de4bacd5d1a00e0162cd7b1c1354ca2a6ca33290))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.4. ([41c41ea](https://github.com/slsfi/digital-edition-frontend-ng/commit/41c41eaf1121e3e388cc077e928107b5c151a1dc))
- Deps: update `marked` to 18.0.13. ([0cbb398](https://github.com/slsfi/digital-edition-frontend-ng/commit/0cbb3985ea7b8e987dfc967ebf9f12b7e4eba081))
- Deps (dev): update `@types/node` to 24.13.6. ([d4faf11](https://github.com/slsfi/digital-edition-frontend-ng/commit/d4faf1140cf30ac0a4b71040c57dc70833037b6b))
- Deps: update transitive dependencies. ([93e1b5f](https://github.com/slsfi/digital-edition-frontend-ng/commit/93e1b5fda8a6a3972e0161680818ab899e341c48))

### Fixed

- Home: center-justify footer block in portrait mode. ([a94e9eb](https://github.com/slsfi/digital-edition-frontend-ng/commit/a94e9eb96847bcbe0b6167f62ed7a737b6629282))
- Search: cancel stale first-match scroll retry intervals when restarting or leaving a view. ([99e58d3](https://github.com/slsfi/digital-edition-frontend-ng/commit/99e58d3e01f6a2f62f908814bbfe71bfc42bbb2f))
- Tests: use headless Chrome with GPU acceleration disabled by default and repair stale unit-test setup. ([5dca5d6](https://github.com/slsfi/digital-edition-frontend-ng/commit/5dca5d661dc5c603037d33b8e2611dc754b19297))
- SSR: return HTTP 404 for routes rendered by the page-not-found wildcard route. ([7181467](https://github.com/slsfi/digital-edition-frontend-ng/commit/7181467e2046a7e0763f61e13eaa2b4424ff3403))

### Removed

- Zone.js from the browser and server runtimes. ([2483ec1](https://github.com/slsfi/digital-edition-frontend-ng/commit/2483ec108779047728c69452515ccd1fd1463d28))
- Redundant `NgZone.run()` and `NgZone.runOutsideAngular()` wrappers from the zoneless application. ([13c5a92](https://github.com/slsfi/digital-edition-frontend-ng/commit/13c5a92cde00172f2133a491a44f3655999c43d3))



## [3.0.1-production.1] – 2026-09-09

### Changed

- Update to base version [`3.0.1`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/3.0.1) from upstream, original repository. ([4f4691b](https://github.com/slsfi/vonwright-frontend/commit/4f4691b8cfcf632c0d6ec0806850b75856a53e6c))
- Align `custom.scss` with v3.0.0 changes. ([7cca6b5](https://github.com/slsfi/vonwright-frontend/commit/7cca6b555e15a34243c282ad416128c4054098d1))



## [3.0.1] – 2026-09-08

### Changed

- Deps: update `marked` to 18.0.12. ([c6ed093](https://github.com/slsfi/digital-edition-frontend-ng/commit/c6ed0937cc54b1796523edbcb25c9106083a73c0))
- Deps: update transitive dependencies. ([4792e04](https://github.com/slsfi/digital-edition-frontend-ng/commit/4792e04254e785594760c9a67e762ef4966e77e9))

### Fixed

- Sass variables import path for TEI v2 styling. ([c0f82a6](https://github.com/slsfi/digital-edition-frontend-ng/commit/c0f82a6fd48a4a73c730cfb3d34703771f4afe18))



## [3.0.0] – 2026-09-07

### BREAKING CHANGES

- Node.js `^24.15.0` and npm `>=11.16.0` required.
- Supported browsers aligned with Angular major version browser support.
- Home page styling defaults have changed:
  - The site presentation text block is start-aligned in landscape mode (previously centered).
  - The banner title and subtitle have a transparent background with full opacity (previously the main background colour with `0.8` opacity).
  - The text content column is centred with a maximum width of `750px` (previously its main sections had a maximum width of `1000px`).
  - The site title, subtitle and footer are centred in portrait mode (previously start-aligned).
  - The search bar is centred in wide portrait mode (previously start-aligned).
- Scoped CSS variable defaults for info overlays, elastic search, indices, text variants, semantic highlighting, the text changer and the top menu now use inline fallbacks where the variables are consumed. The corresponding files in `src/theme/scoped-variables` have been removed without changing the defaults or supported override selectors.
  - Existing overrides in [`custom.scss`](src/assets/custom_css/custom.scss) remain compatible. Forks that edited or imported the removed partials must migrate those customisations to `custom.scss` or to the inline fallbacks.
  - The unused `--top-menu-logo-height` variable has been removed.

### Added

- Home: CSS variables for easier styling customisation, with inline defaults in [`home.page.scss`](src/app/pages/home/home.page.scss) and an override reference in [`custom.scss`](src/assets/custom_css/custom.scss). ([bae21a8](https://github.com/slsfi/digital-edition-frontend-ng/commit/bae21a8eed208addbc625ba3e0aaa6b3f8e7adad), [93c508c](https://github.com/slsfi/digital-edition-frontend-ng/commit/93c508c9535afb14134fcd91fd86b72cc8e6af2c))
- TEI styling: alternate (v2) CSS styles for TEI text. To use, change the included SCSS file in [`global.scss`](src/global.scss) from [`_inc-global-tei.scss`](src/theme/_inc-global-tei.scss) to [`_inc-global-tei-v2.scss`](src/theme/_inc-global-tei-v2.scss). Note that the new styles require a different HTML structure. ([138530d](https://github.com/slsfi/digital-edition-frontend-ng/commit/138530d5a80a89a251a54397621aaa4e7a895dcb))

### Changed

- Upgrade the required Node.js runtime and Docker build image to Node 24 with npm 11, update `@types/node` to version 24, and update `gzipper` to 8.3.0. ([ac44eb7](https://github.com/slsfi/digital-edition-frontend-ng/commit/ac44eb748f5c4d174f8f8d83ce07c5c693ff98c8))
- Upgrade `actions/checkout` in Docker build action workflow to v7. ([4eef553](https://github.com/slsfi/digital-edition-frontend-ng/commit/4eef5533a9388e89b3b74626cebe9ccb82a1da13))
- Add version-pinned npm install-script approvals and document the transitive dependency update workflow. ([1f76867](https://github.com/slsfi/digital-edition-frontend-ng/commit/1f76867ff05f60856042ca67b2d2a15c9d0fb411))
- Inline scoped CSS variable defaults. ([96e058c](https://github.com/slsfi/digital-edition-frontend-ng/commit/96e058c8ba7e981e63bb2cada9ddac47753bbdbf))
- Deps: update `@angular/core` to 22.1.5 and `@angular/cli` to 22.1.7. ([e06a4c5](https://github.com/slsfi/digital-edition-frontend-ng/commit/e06a4c54d48ea4df4d48456aacdbb4f8bc0296f2), [b5879d3](https://github.com/slsfi/digital-edition-frontend-ng/commit/b5879d35ae0b7c7ad617a67d35d4450d709df67a), [b234581](https://github.com/slsfi/digital-edition-frontend-ng/commit/b2345818b0195e698607c5fc3d97a1aac5b87643), [06d27cf](https://github.com/slsfi/digital-edition-frontend-ng/commit/06d27cf110901f47ca1ca34ad4e720bfbfd2bc95))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 9.0.2. ([599a52a](https://github.com/slsfi/digital-edition-frontend-ng/commit/599a52aa85e87bfd4d5759823ab63d7aaa047742), [821a4e2](https://github.com/slsfi/digital-edition-frontend-ng/commit/821a4e2b5827beb20a2ab5be648b9c5a5db3d539), [f2b1d5c](https://github.com/slsfi/digital-edition-frontend-ng/commit/f2b1d5cfcc6b161c16e8c94ddcbe579e3ec65e35))
- Deps: update `express-rate-limit` to 8.7.0. ([8b61181](https://github.com/slsfi/digital-edition-frontend-ng/commit/8b61181a8dded7c0cc1800bc6d0be2e580ab4df5))
- Deps: update `marked` to 18.0.11. ([c52869b](https://github.com/slsfi/digital-edition-frontend-ng/commit/c52869b200547a75b4d3c9fd411e1ec8f7fb7cc2))
- Deps: pin `zone.js` to 0.15.1. ([e41cdf7](https://github.com/slsfi/digital-edition-frontend-ng/commit/e41cdf7860d3c4595f7b6b822ba631a7e9f3335c))
- Deps: update transitive dependencies. ([e44df10](https://github.com/slsfi/digital-edition-frontend-ng/commit/e44df100ae15b694b025b3f4d06105e39e70935c), [c7e7dfd](https://github.com/slsfi/digital-edition-frontend-ng/commit/c7e7dfd05afd63e8b366c37ffd9bd8374c4acf02))
- Update documentation. ([770669d](https://github.com/slsfi/digital-edition-frontend-ng/commit/770669dd88041b221192932e49c79b9355f1dd1e))

### Fixed

- SSR smoke test: honor non-default `--base-url` values in URL assertions while preserving forwarded-host and configured-origin proxy coverage. ([45201bb](https://github.com/slsfi/digital-edition-frontend-ng/commit/45201bb9256d3d90f40be7554159818318ac2de6))
- Restore Dependabot dependency updates by removing the incompatible `devEngines.packageManager` range and treating npm 11.16.0 as a minimum version. ([604d3b8](https://github.com/slsfi/digital-edition-frontend-ng/commit/604d3b8ad56ea1a7815d67bc4811d9440134e18c))
- Use Ionic 9.0.2's routed-page change-detection fix and remove the now-redundant manual change-detection workarounds from collection introduction and index pages. ([0ca00ee](https://github.com/slsfi/digital-edition-frontend-ng/commit/0ca00ee9a87bd6a9f17e3076327480b5a25e8e56))

### Removed

- Unused `ion-datetime` and `ion-datetime-button` styles; the application no longer contains either component. ([96e058c](https://github.com/slsfi/digital-edition-frontend-ng/commit/96e058c8ba7e981e63bb2cada9ddac47753bbdbf))



## [2.7.9-production.1] – 2026-09-03

### Changed

- Update to base version [`2.7.9`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.7.9) from upstream, original repository. ([31999cc](https://github.com/slsfi/vonwright-frontend/commit/31999cc622a02ecc77693fda08dd5332b0b5e025))



## [2.7.9] – 2026-09-03

### Changed

- Deps: update `@angular/core` to 20.3.30 and `@angular/cli` to 20.3.36. ([2b3cc66](https://github.com/slsfi/digital-edition-frontend-ng/commit/2b3cc667f3097892f7434ea2fb5702efb976c96c), [26d7eab](https://github.com/slsfi/digital-edition-frontend-ng/commit/26d7eabc6b4c1164ef7746f49ce2d2c929542f59))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 8.8.19. ([b5608bd](https://github.com/slsfi/digital-edition-frontend-ng/commit/b5608bdcdc4e7c3753985f17ce846e1591f7f451))
- Deps: update `express-rate-limit` to 8.7.0. ([2166f65](https://github.com/slsfi/digital-edition-frontend-ng/commit/2166f653240a53d0d4bdca75ef9e35219e6b9113))
- Deps: update `marked` to 18.0.11. ([77ff7dc](https://github.com/slsfi/digital-edition-frontend-ng/commit/77ff7dc408f327697700ae88acc86a900f5a2dfd))
- Deps: update transitive dependencies. ([6535a41](https://github.com/slsfi/digital-edition-frontend-ng/commit/6535a41250ff5e2520387c46bdfe282ca82f1e37))



## [2.7.8] – 2026-08-18

### Changed

- Deps: update `@angular/core` to 20.3.28 and `@angular/cli` to 20.3.34. ([594e037](https://github.com/slsfi/digital-edition-frontend-ng/commit/594e0375b779079246fc2c5b542fc4c113e0b03b))
- Deps: update `@ionic/angular` and `@ionic/angular-server` to 8.8.18 and `ionicons` to 8.1.0. ([0dc0e88](https://github.com/slsfi/digital-edition-frontend-ng/commit/0dc0e88d32e0567f0080d5013d64b4a4eafcc08d), [d06be91](https://github.com/slsfi/digital-edition-frontend-ng/commit/d06be9129776d57fcd2a6c91655864837f59dfc2))
- Deps: update `marked` to 18.0.10. ([781b10d](https://github.com/slsfi/digital-edition-frontend-ng/commit/781b10db8896c1355e24de925b3a8af4fcc7fb8e))
- Deps: update transitive dependencies. ([803de54](https://github.com/slsfi/digital-edition-frontend-ng/commit/803de544b76d7d00e070d92bdd41386aebd958f3))



## [2.7.7] – 2026-08-11

### Changed

- Update `nginx` to 1.30.4. ([92a325b](https://github.com/slsfi/digital-edition-frontend-ng/commit/92a325bf865898345701c5a4f127fb155b7f80fc))
- Deps: update `@angular/core` to 20.3.27 and `@angular/cli` to 20.3.33. ([c4a9ce6](https://github.com/slsfi/digital-edition-frontend-ng/commit/c4a9ce648d21d083c48e0a22594417a2faa4db6c), [67d43b1](https://github.com/slsfi/digital-edition-frontend-ng/commit/67d43b165e3cf56c3d018e398deb1bd3aa691575))
- Deps: update `express-rate-limit` to 8.6.2. ([07701ce](https://github.com/slsfi/digital-edition-frontend-ng/commit/07701ceab348960aa317222082275623d09a2cf7), [57aa7f5](https://github.com/slsfi/digital-edition-frontend-ng/commit/57aa7f5c93342dba2237a989367b1ca18243d3cc))
- Deps: update `marked` to 18.0.9. ([68de792](https://github.com/slsfi/digital-edition-frontend-ng/commit/68de792cdb70ac9143a8e6ddc831a91b1e258c09), [c7c100a](https://github.com/slsfi/digital-edition-frontend-ng/commit/c7c100af8b53497b6b709158aabb5784fd2a4bae))
- Deps (dev): update `@types/node` to 22.20.1. ([f140102](https://github.com/slsfi/digital-edition-frontend-ng/commit/f1401028989dfa72aa105fba1b0c8a8535fd1ead))
- Deps: update transitive dependencies. ([7c2ab32](https://github.com/slsfi/digital-edition-frontend-ng/commit/7c2ab32126b496a6778d778bfa6d4854d6a5f107), [a40ed77](https://github.com/slsfi/digital-edition-frontend-ng/commit/a40ed773641cdb308b1804617b657eeb7f714345))

### Removed

- Deps: remove deprecated `@angular/animations`. ([50f4ad6](https://github.com/slsfi/digital-edition-frontend-ng/commit/50f4ad6d45d7cd3779ec87e8dba1ca5f47d03f48))



## [2.7.6] – 2026-06-23

### Changed

- Deps (dev): update `@types/node` to 22.20.0. ([b251b78](https://github.com/slsfi/digital-edition-frontend-ng/commit/b251b789258a3170f88e9be0224ed45ed2f730b8))
- Deps (dev): pin `gzipper` to patch versions of 8.2.x since >= 8.3.0 requires Node 24. ([ddb4b04](https://github.com/slsfi/digital-edition-frontend-ng/commit/ddb4b0478ec79b51b608d5c534f37e7719213a85))

### Fixed

- SSR: keep canonical and Open Graph URLs on the configured HTTPS origin when the app is deployed behind an internal HTTP proxy hop. ([f6c01de](https://github.com/slsfi/digital-edition-frontend-ng/commit/f6c01dec3e07a79cd97ceff14e9e6442331fefd4))



## [2.7.5-production.1] – 2026-06-18

### Changed

- Update to base version [`2.7.5`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.7.5) from upstream, original repository. ([420b3c0](https://github.com/slsfi/vonwright-frontend/commit/420b3c06efdf3348dd856afedf32233c18f25b2a))



## [2.7.5] – 2026-06-18

### Changed

- Update `nginx` to 1.30.3. ([11bd22c](https://github.com/slsfi/digital-edition-frontend-ng/commit/11bd22cb9cf03a6443385d12ae9cc5b8e210190a))
- Deps: update `@angular/core` to 20.3.25 and `@angular/cli` to 20.3.29. ([224aff2](https://github.com/slsfi/digital-edition-frontend-ng/commit/224aff27ab5480d4889461c3424eac47df0572cc))
- Deps: update `marked` to 18.0.5. ([59fef9e](https://github.com/slsfi/digital-edition-frontend-ng/commit/59fef9e0804cce73f47f9b1d381327e7347fd9ad))
- Deps (dev): update `@types/node` to 22.19.21. ([ddeada7](https://github.com/slsfi/digital-edition-frontend-ng/commit/ddeada796c1a0875e7fe9ad55d4f617a3d0172fc))
- Deps (dev): update `ng-extract-i18n-merge` to 3.4.0. ([7eed2df](https://github.com/slsfi/digital-edition-frontend-ng/commit/7eed2df982b3d87b3bd0c4244cb0d1b7d86cabfb))
- Deps: update transitive dependencies. ([982ef53](https://github.com/slsfi/digital-edition-frontend-ng/commit/982ef539f50cbc96784d3e492217723096e46d34))

### Fixed

- Set document title for verify-email page. ([bc85b0e](https://github.com/slsfi/digital-edition-frontend-ng/commit/bc85b0e655be1eee7be09ae950f167a9df07059a))
- Article: redirect to the active locale's configured route when switching languages from an article URL with a locale-specific route name. ([c641b76](https://github.com/slsfi/digital-edition-frontend-ng/commit/c641b76d42335e4d65c94f3d4d84964a57027ccd))
- Top menu: use configured localized article route names in language links. ([f70990a](https://github.com/slsfi/digital-edition-frontend-ng/commit/f70990a41c0ab8361a7638e481149590cbee0faf))



## [2.7.4] – 2026-06-03

### Changed

- Deps: update `@angular/core` to 20.3.24 and `@angular/cli` to 20.3.27. ([66c58a0](https://github.com/slsfi/digital-edition-frontend-ng/commit/66c58a04d4910a2e663bd33efc7d93017d168567))
- Deps: update transitive dependencies. ([456a12f](https://github.com/slsfi/digital-edition-frontend-ng/commit/456a12fcfd00a01b6e8cc3ee9c6205a82375973c))



## [2.7.3] – 2026-06-01

### Changed

- "Permanent URL" translation in English. ([b4724fe](https://github.com/slsfi/digital-edition-frontend-ng/commit/b4724fe633ffe11ac4128bded0c87b7dff273d51))
- Deps: update `@angular/core` to 20.3.23. ([601ac40](https://github.com/slsfi/digital-edition-frontend-ng/commit/601ac405f00735d6e021f1f598fb5f6191522778))
- Deps: update transitive dependencies. ([583effa](https://github.com/slsfi/digital-edition-frontend-ng/commit/583effa35a02d46a5c1cc73ff5b23ce4a21c1424))

### Fixed

- Search: start search instruction when filters disabled. ([6be38b4](https://github.com/slsfi/digital-edition-frontend-ng/commit/6be38b4523baf60a8f2597c5ffb2a6cc8501d041))
- Search: increase contrast of text type labels. ([6545cb0](https://github.com/slsfi/digital-edition-frontend-ng/commit/6545cb0a02bdbfa1defcb24320af48262ff94fdb))
- Register: wrap long checkbox labels. ([6e1da1c](https://github.com/slsfi/digital-edition-frontend-ng/commit/6e1da1c9410836993a2cc12bacf07a9a860c818e))



## [2.7.2] – 2026-05-28

### Fixed

- Search: enable search controls after initial filters load on fresh page loads. ([7a89a0f](https://github.com/slsfi/digital-edition-frontend-ng/commit/7a89a0f2f944135df721d871b7311831fc985bf3))



## [2.7.1] – 2026-05-28

### Changed

- Update `nginx` to 1.30.2. ([456131c](https://github.com/slsfi/digital-edition-frontend-ng/commit/456131ca00593648560c48d2f97a468994597c48))
- Deps: update `@angular/core` to 20.3.22. ([05fdeff](https://github.com/slsfi/digital-edition-frontend-ng/commit/05fdeff3cfdc50f9b57ab4910a5b9bc205ae2700))
- Deps: update transitive dependencies. ([e4fc9d8](https://github.com/slsfi/digital-edition-frontend-ng/commit/e4fc9d870e7d74819662568f2126912950e83f8c))

### Fixed

- Metadata: left-align headings. ([395d7ef](https://github.com/slsfi/digital-edition-frontend-ng/commit/395d7ef44be02db56f97bbac9f161cbf51022afd))
- Metadata: no metadata message in Swedish. ([376ca80](https://github.com/slsfi/digital-edition-frontend-ng/commit/376ca80283a7e26fce1218dad5c178201d32643f))
- Auth: preserve query params in top menu language links after router redirects. ([c276417](https://github.com/slsfi/digital-edition-frontend-ng/commit/c27641712b63995c564cb0fc8c9c85bcd3775574))
- Search: show an error if initial filter aggregations cannot be loaded. ([86e2ab5](https://github.com/slsfi/digital-edition-frontend-ng/commit/86e2ab57ac0ffd5a3b0a0311f292754d7003fb8b))



## [2.7.0-production.1] – 2026-05-22

### Changed

- Update to base version [`2.7.0`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.7.0) from upstream, original repository. ([06c699a](https://github.com/slsfi/vonwright-frontend/commit/06c699ad5259d5b21138f0d6b9fdabb4f8992d5e))



## [2.7.0] – 2026-05-22

### Added

- Broaden publication metadata support in the text metadata UI. The supported field contract is documented in [`docs/PUBLICATION-METADATA.md`](docs/PUBLICATION-METADATA.md). ([a051729](https://github.com/slsfi/digital-edition-frontend-ng/commit/a051729162a9834b64c9930d6b05f49c7f1dd9a7), [d1c33b9](https://github.com/slsfi/digital-edition-frontend-ng/commit/d1c33b9a1fc7ae8ca72e262e40fe9fd8358a6234), [7a7840c](https://github.com/slsfi/digital-edition-frontend-ng/commit/7a7840c0e59ef0a03c4455f523a6086f996866be))

### Changed

- Improve UI for publication metadata. ([fcfe2de](https://github.com/slsfi/digital-edition-frontend-ng/commit/fcfe2dee4340e38fce849559c40972ac25770686), [c43aa07](https://github.com/slsfi/digital-edition-frontend-ng/commit/c43aa0733405690cb1c5a20bac858499cf34a824), [d6a19cc](https://github.com/slsfi/digital-edition-frontend-ng/commit/d6a19cca6ba6f6120a1b421b162a5b7db6b37915))
- Update `nginx` to 1.30.1. ([5d8f654](https://github.com/slsfi/digital-edition-frontend-ng/commit/5d8f6544af3091ae1636fed8d0ca48a9c2be40b7))
- Deps: update `@angular/core` to 20.3.21 and `@angular/cli` to 20.3.26. ([822ad9b](https://github.com/slsfi/digital-edition-frontend-ng/commit/822ad9b0f105d2fd5240db87dea4a50d0582c65a), [359c03e](https://github.com/slsfi/digital-edition-frontend-ng/commit/359c03e4207b0c1a842cf2137b07e4ffcd2bdb2c))
- Deps: update `express-rate-limit` to 8.5.2. ([e1842be](https://github.com/slsfi/digital-edition-frontend-ng/commit/e1842be6cacf5b0146be04f7425b6aed42b0cb6d), [e2e84d8](https://github.com/slsfi/digital-edition-frontend-ng/commit/e2e84d8d0911729c6b96cd056356ec1f53bbc7b5))
- Deps: update `marked` to 18.0.4. ([e569689](https://github.com/slsfi/digital-edition-frontend-ng/commit/e569689d9d908aaaa1789c465d3cbdc1e4b46328), [c984fb9](https://github.com/slsfi/digital-edition-frontend-ng/commit/c984fb902de96abacd5cd5c3db710b25a113807b))
- Deps (dev): update `@types/node` to 22.19.19. ([6b8888f](https://github.com/slsfi/digital-edition-frontend-ng/commit/6b8888f1fdac1f4ec8f03f99acbba9ed8953a75d))
- Deps: update transitive dependencies. ([54adbd9](https://github.com/slsfi/digital-edition-frontend-ng/commit/54adbd9372c66789c6cd2973abbbb48cfbe2019e), [45811ca](https://github.com/slsfi/digital-edition-frontend-ng/commit/45811caae26dbd45987be52d63fa17cccfa468a1), [7410f9f](https://github.com/slsfi/digital-edition-frontend-ng/commit/7410f9fbe2ddd0728fa7805ab95e4e51d4ca1fe6), [66a7c1e](https://github.com/slsfi/digital-edition-frontend-ng/commit/66a7c1e829bd52f5d5b27137f75323aba25aaa6b), [2464f50](https://github.com/slsfi/digital-edition-frontend-ng/commit/2464f50adac13d3bc46a7def4d6c56b9ade31cdf))

### Fixed

- Translations. ([b25e64e](https://github.com/slsfi/digital-edition-frontend-ng/commit/b25e64e39846a4b6451557c03b8da4ec4e98fdb8), [f22a276](https://github.com/slsfi/digital-edition-frontend-ng/commit/f22a27610f204b42e47421754aeb002b53bac760), [eaf77ce](https://github.com/slsfi/digital-edition-frontend-ng/commit/eaf77ce9406e5616d57ee7df66831aded8b67e1f))
- Test-entrypoint for running Angular specs. ([753d0a7](https://github.com/slsfi/digital-edition-frontend-ng/commit/753d0a74b49ee0c1705d1f2f4578f8b1dd0e3948))
- Auth: keep requests with caller-supplied `Authorization` headers out of the interceptor-managed refresh flow, and on terminal refresh auth failures redirect to `/login` while preserving the current safe internal route through forced re-authentication via shared guard/interceptor redirect-query construction. ([af85ac7](https://github.com/slsfi/digital-edition-frontend-ng/commit/af85ac77d32073dc28e2c95a60a36efaa7c2a59e))
- Auth: treat `/session/validate` backend `422` responses as terminal auth failures alongside `401`, so malformed/unusable bearer tokens on protected route validation clear auth state and redirect to `/login`. ([b948f5f](https://github.com/slsfi/digital-edition-frontend-ng/commit/b948f5ffedf3a82772736248badd0334e81326e2))
- Auth: require restored token pairs to pass one-time startup `/session/validate` before marking the user authenticated, and wait for that bootstrap check in the auth guard. ([627702a](https://github.com/slsfi/digital-edition-frontend-ng/commit/627702a46a06b0cb6914f283056fec39d0ccd941))
- Auth: require refreshed access tokens to pass `/session/validate` before storing them or retrying failed backend requests. ([97e7845](https://github.com/slsfi/digital-edition-frontend-ng/commit/97e7845ba5402e95b0a4b3fbd675aaee1eec6dbf))
- Publication metadata: allow missing and unknown backend fields while normalizing optional arrays to empty arrays and scalar fields to `null`. ([3c382bf](https://github.com/slsfi/digital-edition-frontend-ng/commit/3c382bfdd4b50cfa882788f38e3ea29061539f4f))



## [2.6.6] – 2026-04-20

### Fixed

- Translations. ([8ec4de1](https://github.com/slsfi/digital-edition-frontend-ng/commit/8ec4de13ccb6cad6a35605512a4d911bc802c0d0), [31cc600](https://github.com/slsfi/digital-edition-frontend-ng/commit/31cc6007ddb8e28d8274c8c6181a0e952fb2b7a1))
- Auth: protect the `content` route with `authGuard` and derive sitemap auth-protected route exclusions from the canonical route definitions. ([82589c5](https://github.com/slsfi/digital-edition-frontend-ng/commit/82589c5ea2794be134dea10f17b3ca152e1a2b17))



## [2.6.5-production.1] – 2026-04-20

### Changed

- Update to base version [`2.6.5`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.6.5) from upstream, original repository. ([c5e34a7](https://github.com/slsfi/vonwright-frontend/commit/c5e34a73e270056bc84b89ddbdbfb760fe562f57))



## [2.6.5] – 2026-04-20

### Changed

- Deps: update `marked` to 18.0.2. ([d941256](https://github.com/slsfi/digital-edition-frontend-ng/commit/d94125662eb2a60c4d36f9b618e76f6516a9cdd0))
- Deps: update transitive dependencies. ([fb2c220](https://github.com/slsfi/digital-edition-frontend-ng/commit/fb2c220f653214aa5bdabf01f644c90c8e293fdc))



## [2.6.4] – 2026-04-17

### Changed

- Update `nginx` to 1.30.0 and remove unnecessary WebSocket-oriented proxy directives from `nginx.conf`. ([70a80af](https://github.com/slsfi/digital-edition-frontend-ng/commit/70a80af61684ceca4992c9644227d1f7c06779b6))
- Deps: update `@angular/core` to 20.3.19 and `@angular/cli` to 20.3.24. ([4348243](https://github.com/slsfi/digital-edition-frontend-ng/commit/4348243b9ebc07654bb055dc35bcc46915b98584))
- Deps: update `express-rate-limit` to 8.3.2. ([eaf5ef5](https://github.com/slsfi/digital-edition-frontend-ng/commit/eaf5ef5af354bcfc30710d5a204539dfa3a2c7d8))
- Deps: update `marked` to 18.0.1. ([1d84cec](https://github.com/slsfi/digital-edition-frontend-ng/commit/1d84cec3ce2e29dec2981bd9bd6bc57b7e915208))
- Deps: update `marked-custom-heading-id` to 2.0.17. ([f6ea1c3](https://github.com/slsfi/digital-edition-frontend-ng/commit/f6ea1c39877881140576bde7483e5bd797c3f3bc))
- Deps (dev): update `@types/node` to 22.19.17. ([a169ea4](https://github.com/slsfi/digital-edition-frontend-ng/commit/a169ea469d11b47776e4be47016953fb624b4e81))
- Deps: update transitive dependencies. ([b0c9365](https://github.com/slsfi/digital-edition-frontend-ng/commit/b0c9365a9438760d6817624dfa922a069d1f4df2))

### Fixed

- Missing and incorrect translations. ([ac75aa9](https://github.com/slsfi/digital-edition-frontend-ng/commit/ac75aa9539f919c382fe1d1ef13566283c825fa1))



## [2.6.3-production.1] – 2026-03-30

### Changed

- Update to base version [`2.6.3`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.6.3) from upstream, original repository. ([c14059b](https://github.com/slsfi/vonwright-frontend/commit/c14059b4505be9af9e23ce7184ac99a9addc9a89))



## [2.6.3] – 2026-03-30

### Changed

- Update `nginx` to 1.28.3. ([388e100](https://github.com/slsfi/digital-edition-frontend-ng/commit/388e100d9440b567b56950ab22bf8b5725b18ab1))
- Deps: update `@angular/cli` to 20.3.22. ([081b15b](https://github.com/slsfi/digital-edition-frontend-ng/commit/081b15bafbc1992351a4acdd57ad4574bdf8221d))
- Deps: update `htmlparser2` to 12.0.0. ([4c93476](https://github.com/slsfi/digital-edition-frontend-ng/commit/4c93476b2c3a03a0856b36151243e941e80c93ed))
- Deps: update `marked` to 17.0.5. ([6ad7e40](https://github.com/slsfi/digital-edition-frontend-ng/commit/6ad7e40e0dee0f3d67bf5b818cd7642f9474fbcc))
- Deps: update transitive dependencies. ([02add5b](https://github.com/slsfi/digital-edition-frontend-ng/commit/02add5bc968433772092f787b6ed2d0258817db1))



## [2.6.2] – 2026-03-20

### Changed

- Docs: add to-do note about main side menu articles wrapper label. ([1b37144](https://github.com/slsfi/digital-edition-frontend-ng/commit/1b37144f0d4d785116a3a102cb55628b54f04d41))
- Auth: use Angular location APIs for JWT URL cleanup. ([6346a37](https://github.com/slsfi/digital-edition-frontend-ng/commit/6346a37f4abb3094781cc8a382e156ce6b481478))
- Auth: show immediate in-flight feedback in login, register, forgot-password, and reset-password submit buttons, disable repeated submits while requests are in progress, and keep reset-password completion on the page instead of redirecting to login. ([5cecf92](https://github.com/slsfi/digital-edition-frontend-ng/commit/5cecf92066669992790e907fa68d5620a42a5f92))
- Auth: improve status message styling. ([23110eb](https://github.com/slsfi/digital-edition-frontend-ng/commit/23110eb328a681e1a98e2f1e128ac1a49c3363a9))
- Auth: link to registration page from login page. ([854c0ce](https://github.com/slsfi/digital-edition-frontend-ng/commit/854c0ceb66438c60c9226dd0057055be332b3f5a))
- Deps: update `@angular/cli` to 20.3.21. ([5fbbeb4](https://github.com/slsfi/digital-edition-frontend-ng/commit/5fbbeb493499490b481c61a043405bd2d6cac6d6))
- Deps: update transitive dependencies. ([867ef86](https://github.com/slsfi/digital-edition-frontend-ng/commit/867ef86a15ca6813c3e6c316637f9172c919fbf3))

### Fixed

- Clear transient feedback on cached auth pages. ([3f294fa](https://github.com/slsfi/digital-edition-frontend-ng/commit/3f294fadd4d908ae50d95aa16cfc55eee4eec2d3))
- Auth: treat invalid link as terminal state for password reset page. ([dade0f6](https://github.com/slsfi/digital-edition-frontend-ng/commit/dade0f60ec05ce6cc50735bdd362a931bdd606ce))



## [2.6.1-production.1] – 2026-03-17

### Changed

- Update to base version [`2.6.1`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.6.1) from upstream, original repository. ([a2296b8](https://github.com/slsfi/vonwright-frontend/commit/a2296b8811e8e679c33eaa317fe14ce0ae77311e))
- Enable feature based routes and separate cookie policy page in config. ([a6b71ec](https://github.com/slsfi/vonwright-frontend/commit/a6b71ece5c66e004a5291087d883206fe8ce2797))

### Fixed

- Badge URLs in `README.md`. ([edfeac9](https://github.com/slsfi/vonwright-frontend/commit/edfeac97d9fb27fec1730656fd5478de654f2e31))

### Removed

- Cookie banner CSS from `custom.scss`. ([617d624](https://github.com/slsfi/vonwright-frontend/commit/617d62402a867bc64987617f6b766a25fe84d6dc))



## [2.6.1] – 2026-03-13

### Changed

- Deps: update `@angular/core` to 20.3.18. ([7330ec2](https://github.com/slsfi/digital-edition-frontend-ng/commit/7330ec2ae217ba6da5dcd699e560f258486e9515))
- Deps: update transitive dependencies. ([15d3be4](https://github.com/slsfi/digital-edition-frontend-ng/commit/15d3be4b1dfff40f313a9daf28561b8d1ff4bb7b))



## [2.6.0] – 2026-03-12

### Added

- Optional authentication-guarded routing and token-based authentication flow. Auth-guarded routing is disabled by default and can be enabled by setting `app.auth.enabled` to `true` in the config. Auth API base URL can be set with `app.auth.backendAuthBaseURL` – if missing, auth service falls back to the origin of `app.backendBaseURL`. For details about this feature, see the [development notes](docs/DEVELOPMENT.md). ([e6934d4](https://github.com/slsfi/digital-edition-frontend-ng/commit/e6934d490642beacc5f9dacbe5451b65e52eed42))
- App-level rate limiting for dynamic SSR render requests (`express-rate-limit`). Added config option `app.ssr.trustProxyHops` (default: `2`) to control how many proxy hops Express trusts when resolving `req.ip` for the limiter. ([aecc962](https://github.com/slsfi/digital-edition-frontend-ng/commit/aecc9624b5e01a3daa3ba2d6ff75edc313559d29))
- SSR auth-mismatch mitigation for auth-enabled mode: generate auth-guarded route path metadata and force client-rendered index HTML (CSR shell) for those protected requests in `server.ts`, while non-protected routes stay on SSR. Also add auth-enabled-only `ngSkipHydration` markers for `top-menu` and `main-side-menu` in `app.component.html` to avoid future hydration mismatches on public SSR pages. ([67f5d93](https://github.com/slsfi/digital-edition-frontend-ng/commit/67f5d93cc10716c5d5bddd3439958c0a329d6161))
- Auth: change password flow. ([1fc38c0](https://github.com/slsfi/digital-edition-frontend-ng/commit/1fc38c01346be78b29c2826e2cf3b09e015026db), [c44f4d4](https://github.com/slsfi/digital-edition-frontend-ng/commit/c44f4d4b013e831ccd4ce826c0c464b8b4dafcd9))
- Auth: `register` page for creating an account. ([398abef](https://github.com/slsfi/digital-edition-frontend-ng/commit/398abef2fb7189b8edf3fd855864acaf4abeaccb))
- Auth: `verify-email` page for email-verification links. ([4591dec](https://github.com/slsfi/digital-edition-frontend-ng/commit/4591dec1288b91e07387b804471b14f33742127c), [ef24a5e](https://github.com/slsfi/digital-edition-frontend-ng/commit/ef24a5efccf18d6451c5c95a909aac68c8c04083), [47bad48](https://github.com/slsfi/digital-edition-frontend-ng/commit/47bad48ec8c4073e0180d45aeff6674f1ad0b13d))
- [`AGENTS.md`](AGENTS.md) that serves as a contributor guide for this repository. ([42e593b](https://github.com/slsfi/digital-edition-frontend-ng/commit/42e593b8d74a44b2527cd30a4cfb25a766e5a402))
- Test script for verifying UTF-8 encoding of all files under `/src`. ([594df55](https://github.com/slsfi/digital-edition-frontend-ng/commit/594df55a6c8e66e8af71806e04fb14f40cf45308), [d0667eb](https://github.com/slsfi/digital-edition-frontend-ng/commit/d0667eb7047d6b45d101a99a2d2f104fa09e80e1))
- Route-level session validation for auth-guarded pages that do not fetch backend data: routes can opt in with `data.requiresSessionValidation`, and `AuthService` now validates `/session/validate` with throttling/deduplication before allowing navigation. ([a2c0ec6](https://github.com/slsfi/digital-edition-frontend-ng/commit/a2c0ec6361edcbfbab3899e6c1abdc1ce5106f97))
- Login/logout button to the top menu. ([e658aa9](https://github.com/slsfi/digital-edition-frontend-ng/commit/e658aa9a11b0a3d849046f7be6521a9e3b54798e))

### Changed

- Auth: Map login errors from backend error codes. ([15d75e1](https://github.com/slsfi/digital-edition-frontend-ng/commit/15d75e11ea517e9c20a49c8fb12653e980de9801))
- Auth: refactor redirect URL resolution into a shared utility for guard/service flows, centralize auth endpoint URL construction in `AuthService`, and avoid unnecessary refresh-token reads in the interceptor error path. ([7807b4d](https://github.com/slsfi/digital-edition-frontend-ng/commit/7807b4d60b362f43be31cd2967f4fce385cb2f43))
- Deps: update `@angular/cli` to 20.3.20. ([31bcc2b](https://github.com/slsfi/digital-edition-frontend-ng/commit/31bcc2b991c9c29d9b1b3cc02e7209955143d63f), [501d707](https://github.com/slsfi/digital-edition-frontend-ng/commit/501d7077aa93d1fce9f107b2fbd9d9fea97bed6e))
- Deps: update `express-rate-limit` to 8.3.1. ([abc647b](https://github.com/slsfi/digital-edition-frontend-ng/commit/abc647b677b47e67296b2f2388a4526c79f79d22))
- Deps: update `marked` to 17.0.4. ([c22116f](https://github.com/slsfi/digital-edition-frontend-ng/commit/c22116fb8fbdd2a05e0542e83ae73907a95df678))
- Deps (dev): update `@types/node` to 22.19.15. ([8e36b96](https://github.com/slsfi/digital-edition-frontend-ng/commit/8e36b96c817f3edffa415dff885d74a025fcd302))
- Deps (dev): update `ng-extract-i18n-merge` to 3.3.0. In `angular.json`, remove `projects.app.architect.extract-i18n.configurations`. ([76389f2](https://github.com/slsfi/digital-edition-frontend-ng/commit/76389f29063c967bea96ffbad1e42cb8d556564f))
- Deps: update transitive dependencies. ([83b5bfd](https://github.com/slsfi/digital-edition-frontend-ng/commit/83b5bfddce69f85afda28639d7361cbcac9c26d3), [a14786a](https://github.com/slsfi/digital-edition-frontend-ng/commit/a14786a5c664ec1f35ff8882dbfe9f0562574072))
- Update Docker Actions in the Docker build-and-push workflow. ([78b7593](https://github.com/slsfi/digital-edition-frontend-ng/commit/78b7593c97b705eaba36bdd123a5466d4a049fd1))

### Fixed

- Auth: clear partial token state and logout on 401 without refresh token. ([3af6a7c](https://github.com/slsfi/digital-edition-frontend-ng/commit/3af6a7c4d028ac2daf5ff6ae62b1b18c0fb5946c))
- Auth: resolve password change flow by route segment. ([2f2ab14](https://github.com/slsfi/digital-edition-frontend-ng/commit/2f2ab142b2dfea4ffa110846cb5fc41dc790c89c))
- Set document titles for forgot/change/reset password routes. ([85af789](https://github.com/slsfi/digital-edition-frontend-ng/commit/85af7893300c18884ccce23aac615bafdda8b0ac))
- Move terms page before privacy policy page in main side menu. ([77ee5d0](https://github.com/slsfi/digital-edition-frontend-ng/commit/77ee5d0e817d7365aaf7d3ceecfd62047c7d0544))
- Hydration: move invalid `ngSkipHydration` usage off plain `<div>` elements onto valid component hosts in facsimile viewers, and wrap media-collection thumbnails in a dedicated hydration-skipped component. ([47d17e4](https://github.com/slsfi/digital-edition-frontend-ng/commit/47d17e44f98d125690aa08a912f0a74d81ae5951))



## [2.5.1] – 2026-02-27

### Changed

- Deps: update `@angular/core` to 20.3.17 `@angular/cli` to 20.3.18. ([505241b](https://github.com/slsfi/digital-edition-frontend-ng/commit/505241bb2539cffeee8b63a3bcc7c34f6b86db29), [308e768](https://github.com/slsfi/digital-edition-frontend-ng/commit/308e76872bf62363ebbca45e17c4bda8f73c0455))
- Deps (dev): update `@types/node` to 22.19.13. ([a46e892](https://github.com/slsfi/digital-edition-frontend-ng/commit/a46e8921225f14c2de242f45bfa97d96957a0539))
- Deps: update transitive dependencies. ([ce6631c](https://github.com/slsfi/digital-edition-frontend-ng/commit/ce6631c0ab5c2249c4d2eeecd231268f0215b7aa), [084b573](https://github.com/slsfi/digital-edition-frontend-ng/commit/084b57330be2076817ce5071d46e33abed644e28))

### Fixed

- Configure `CommonEngine` `allowedHosts` for Angular SSRF host validation. ([43fe018](https://github.com/slsfi/digital-edition-frontend-ng/commit/43fe018f2e79cc2a9c4bfedd8ba656f9fda6c555))



## [2.5.0] – 2026-02-20

### Added

- Support for dedicated cookie policy, privacy policy, terms of use, and accessibility statement pages. The content of these must be defined in Markdown files in the backend (Markdown folder named `05`: the cookie policy file must have id `01`, the privacy policy `02`, the terms of use `03`, and the accessibility statement `04`). The pages can be enabled in the main side menu by setting the following flags in `component.mainSideMenu.items` in the config to `true`: `cookiePolicy`, `privacyPolicy`, `termsOfUse`, `accessibilityStatement` (all default to `false`). ([ad9af28](https://github.com/slsfi/digital-edition-frontend-ng/commit/ad9af2803972b50e83d61ccf246f57f92640660a))
- Config-driven feature-based production route generation (disabled by default): enable by setting `app.prebuild.featureBasedRoutes` to `true` in the config. `src/app/app.routes.ts` remains the canonical full route list, `src/app/app.routes.generated.ts` is generated for production builds (or copied 1:1 when the feature is disabled), production uses file replacement to switch route files, and sitemap inclusion now follows the same route-enable logic (excluding `search` and `index/:type` by design). ([96f611a](https://github.com/slsfi/digital-edition-frontend-ng/commit/96f611a538f0535e90aaba51877c3d11b2b9e80c))
- Benchmark script for measuring SSR performance, with development docs. ([1c76329](https://github.com/slsfi/digital-edition-frontend-ng/commit/1c7632959b2368c720076fc519c4797b1ca5d849), [545ec87](https://github.com/slsfi/digital-edition-frontend-ng/commit/545ec8775eff3c85cfd8d8e1c5a4c3f9aa5570bd))
- SSR smoke test script for validating key server-rendered HTML responses on localhost, with development docs. ([947b57b](https://github.com/slsfi/digital-edition-frontend-ng/commit/947b57b7f9e3e6f12b3471cf35249624d4d52c32), [2137fe0](https://github.com/slsfi/digital-edition-frontend-ng/commit/2137fe0d5d392db36307058a270909bdedc888fd))

### Changed

- Remove GHA cache export/import from Docker build and push workflow. ([fa0cb88](https://github.com/slsfi/digital-edition-frontend-ng/commit/fa0cb880fa476018c7f9b1b0efc52923b21e5d80))
- Migrate illustration, index-filter, named-entity, and reference-data modals to zoneless-ready. ([bbe69a0](https://github.com/slsfi/digital-edition-frontend-ng/commit/bbe69a0bc2e0132269a2f45e03fe8ca89ce22b2a), [c57e1f6](https://github.com/slsfi/digital-edition-frontend-ng/commit/c57e1f6e69fa9583951f82929e5d9f1a89ad2927), [dac6de4](https://github.com/slsfi/digital-edition-frontend-ng/commit/dac6de4cf85d72500a2ba249ed4816a3e5f3479c), [a5d5c93](https://github.com/slsfi/digital-edition-frontend-ng/commit/a5d5c93084f8fc2ce7aeed65fbfb76ae18bc8a86))
- Collection side menu: clarify highlight state naming and expansion semantics. ([42f1715](https://github.com/slsfi/digital-edition-frontend-ng/commit/42f171528937a3f6c9190764e174febb98eebadb))
- Math-Jax directive: switch from `ngOnChanges` to `afterRenderEffect`. ([343fad8](https://github.com/slsfi/digital-edition-frontend-ng/commit/343fad870cc0030b3cc86a5066d63fa3ba510a8b))
- Lazy-load modal/popover components via dynamic imports on page actions. ([66bdfb9](https://github.com/slsfi/digital-edition-frontend-ng/commit/66bdfb9014788ab1d593b5edf0c95c0413c80c04))
- Avoid collection-text query-param route churn via platform-specific sync service. ([b3dd705](https://github.com/slsfi/digital-edition-frontend-ng/commit/b3dd7053c8d0b451a742584224d1e54701400980))
- Add shared RouteStateSourceService for collection text/introduction pages. ([c51de43](https://github.com/slsfi/digital-edition-frontend-ng/commit/c51de43c9cec5a5b12e07386dbc82acd676186d7))
- Skip legacy-id prefetch on server in collection text page. ([c6c5044](https://github.com/slsfi/digital-edition-frontend-ng/commit/c6c50445f714372e30fa78dcc10b6e5bb3b96963))
- Skip static-html defer placeholder when static collection menus are disabled. ([63b29d1](https://github.com/slsfi/digital-edition-frontend-ng/commit/63b29d18f876d69c62239ed2e29b5e2f34269266))
- Use platform-specific navigation source in AppComponent. ([2e0809b](https://github.com/slsfi/digital-edition-frontend-ng/commit/2e0809b5e448a2bcb1876b7277d1fa488ec04288))
- Disable route preloading on server via platform strategy providers. ([f0856f3](https://github.com/slsfi/digital-edition-frontend-ng/commit/f0856f300b7f55522d2f294941af34ae56799c4e))
- Default lazy-route preloading to idle-if-fast in browser. ([1d334e0](https://github.com/slsfi/digital-edition-frontend-ng/commit/1d334e08f33ed579232ddd5755f1e114b99fa9ef))
- Deps: update `marked` to 17.0.3. ([aec1860](https://github.com/slsfi/digital-edition-frontend-ng/commit/aec1860ee48ea906ff2f023b9adf363bf4bbd163))
- Deps: update transitive dependencies. ([b44b9bf](https://github.com/slsfi/digital-edition-frontend-ng/commit/b44b9bfd02f5b0ded9f4dc5c4bd41649f94ac935), [476f667](https://github.com/slsfi/digital-edition-frontend-ng/commit/476f66796c3dfae039b007566f7722a3e9d5e56e))

### Fixed

- Collection side menu: prevent branch collapse while keeping selectedMenu bounded. ([aa1ec93](https://github.com/slsfi/digital-edition-frontend-ng/commit/aa1ec939151976118be1d2cbbf5ce6793685199a))
- Collection side menu: support repeat-click collapse for highlighted branch links. ([4cf2dcc](https://github.com/slsfi/digital-edition-frontend-ng/commit/4cf2dcc871cd5e9cdb4fb8b90c1322153ffeb26e))
- Resolve canonical/og URLs from SSR request origin and path. ([e4414db](https://github.com/slsfi/digital-edition-frontend-ng/commit/e4414db2c5d2d3ccff5b6891ee468787c4ac9d46))



## [2.4.6-production.1] – 2026-02-13

### Changed

- Update to base version [`2.4.6`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.4.6) from upstream, original repository. ([d23b6e3](https://github.com/slsfi/vonwright-frontend/commit/d23b6e3fcffe16430e430e0c754d3261216277b4))



## [2.4.6] – 2026-02-13

### Changed

- Update `nginx` to 1.28.2. ([3115154](https://github.com/slsfi/digital-edition-frontend-ng/commit/311515499f23f66474373759700974b8055c8849))



## [2.4.5] – 2026-02-13

### Changed

- Update GitHub Actions in the Docker build-and-push workflow. ([5ca772c](https://github.com/slsfi/digital-edition-frontend-ng/commit/5ca772c73375e2f5c536c83a4a825ca4ce61b019))
- Harden Docker build and refresh docs. ([a37575c](https://github.com/slsfi/digital-edition-frontend-ng/commit/a37575c7be1b1df29e7e2f0982ca9bf764d5d8b0))
- Update README. ([5a714d2](https://github.com/slsfi/digital-edition-frontend-ng/commit/5a714d2ecaad5650ce56125e9a91ca475804f3c5))
- Deps: update `marked` to 17.0.2. ([fefe9c7](https://github.com/slsfi/digital-edition-frontend-ng/commit/fefe9c786e9cdcc85146bb9a58c39234abddb58b))
- Deps (dev): update `@types/node` to 22.19.11. ([1e8f8a4](https://github.com/slsfi/digital-edition-frontend-ng/commit/1e8f8a44f8a6eec1504ad3e3c0dd44fc3cdc53f4))
- Deps: update transitive dependencies. ([b82405e](https://github.com/slsfi/digital-edition-frontend-ng/commit/b82405e0f3278d561c6d7cf3d8ab8efb4de50102))



## [2.4.4] – 2026-02-10

### Changed

- Migrate content-grid, occurrences-accordion, pdf-viewer, and text-changer components to zoneless-ready. ([6794f33](https://github.com/slsfi/digital-edition-frontend-ng/commit/6794f33e65f0a6c1f3e3a501953e30ad0f972ac9), [89fb737](https://github.com/slsfi/digital-edition-frontend-ng/commit/89fb737b3895d7193b22df6e83d4e357f79d5a40), [bf5351f](https://github.com/slsfi/digital-edition-frontend-ng/commit/bf5351f8ee24c1f352bb36458cd61ab6a65279ca), [bf2d3a0](https://github.com/slsfi/digital-edition-frontend-ng/commit/bf2d3a0a39f6b9681f9c2618dc33176aef556ae1))
- Migrate download-texts and fullscreen-image-viewer modals to zoneless-ready. ([17dec08](https://github.com/slsfi/digital-edition-frontend-ng/commit/17dec08c82dc7b54f0fa51ea568a9eae353d2c61), [45521de](https://github.com/slsfi/digital-edition-frontend-ng/commit/45521de7cdb8d33296d50e5bec76f1931a408995))
- Migrate decorator query fields to signals. ([786b0be](https://github.com/slsfi/digital-edition-frontend-ng/commit/786b0be704d62d0c5a57103222aa85ed9b1be7fb))
- Replace `HostListener` decorators with the `host` property on `Component` decorator. ([54e5d8e](https://github.com/slsfi/digital-edition-frontend-ng/commit/54e5d8ef28be0678b52bd5b3a3cc0a339f1aa759))
- Defer loading content-grid on home page to the browser. ([aca23d9](https://github.com/slsfi/digital-edition-frontend-ng/commit/aca23d9f9ac5c3bab04859791ff7efc19a748bdf))
- Deps: update `@angular/cli` to 20.3.16. ([1da60d7](https://github.com/slsfi/digital-edition-frontend-ng/commit/1da60d7a2ef0b1a72b9e6464fac46b592f7aa586), [7f59010](https://github.com/slsfi/digital-edition-frontend-ng/commit/7f59010047be7f4a03e4e6c5ec668e4fbc34ea78))
- Deps: update `htmlparser2` to 10.1.0. ([04d2a73](https://github.com/slsfi/digital-edition-frontend-ng/commit/04d2a732871f59db52de92341808dda5b74003ca))
- Deps (dev): update `@types/node` to 22.19.10. ([d08a223](https://github.com/slsfi/digital-edition-frontend-ng/commit/d08a2234b82d8e3b6c37c0db5beebe573896f8ee), [10d46f9](https://github.com/slsfi/digital-edition-frontend-ng/commit/10d46f99d0ae99a6f12d4a9200001cf480e7f5ad))
- Deps (dev): update `karma-jasmine-html-reporter` to 2.2.0. ([8156fb9](https://github.com/slsfi/digital-edition-frontend-ng/commit/8156fb95bcfb8da2c4ccc5ee06d2b1ffde421b7d))
- Deps: update transitive dependencies. ([4f35d4d](https://github.com/slsfi/digital-edition-frontend-ng/commit/4f35d4d4b24bcc19321547047885230aaf21258d), [bbe30f1](https://github.com/slsfi/digital-edition-frontend-ng/commit/bbe30f166c945a673e5a15ca211913535db55b44))

### Fixed

- Treat input variables as readonly in fullscreen image viewer modal. ([5b759a9](https://github.com/slsfi/digital-edition-frontend-ng/commit/5b759a97be0c5e3c69524479b4ab1b78ba71c21e))



## [2.4.3] – 2026-01-14

### Changed

- Deps: update `@angular/cli` to 20.3.14 and `@angular/core` to 20.3.16. ([a16e200](https://github.com/slsfi/digital-edition-frontend-ng/commit/a16e20059d46ea3f13d9731616f23ffd15f8bcbb))
- Deps (dev): update `@types/jasmine` to 5.1.15. ([0b64e97](https://github.com/slsfi/digital-edition-frontend-ng/commit/0b64e97b0b1ae9e0c023271812df289f4c1a53cb))
- Deps (dev): update `@types/node` to 22.19.6. ([b223ba7](https://github.com/slsfi/digital-edition-frontend-ng/commit/b223ba7b18b5df85160478c0dfcb99160c44ff65))
- Deps: update transitive dependencies. ([4891127](https://github.com/slsfi/digital-edition-frontend-ng/commit/48911278894ab311a61040abe67d345311c7d67f))



## [2.4.2-production.2] – 2026-01-13

### Removed

- CookieYes code snippet from `index.html`. ([fab9091](https://github.com/slsfi/vonwright-frontend/commit/fab90916854db098bf05cc22699153fa4cce0050))



## [2.4.2-production.1] – 2025-12-18

### Changed

- Update to base version [`2.4.2`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.4.2) from upstream, original repository. ([0cae771](https://github.com/slsfi/vonwright-frontend/commit/0cae7717b78be8df5c6324f45861bfe407229b71))
- Update Matomo analytics code snippet. ([b696c01](https://github.com/slsfi/vonwright-frontend/commit/b696c018448157d14a82f2af4f650ea0569f5e7c))



## [2.4.2] – 2025-12-18

### Changed

- Deps: update `@angular/cli` to 20.3.13. ([5fa4eb0](https://github.com/slsfi/digital-edition-frontend-ng/commit/5fa4eb0759a2b71922020143b3ff42947ff7627b))
- Deps (dev): update `@types/node` to 22.19.3. ([6ddc09c](https://github.com/slsfi/digital-edition-frontend-ng/commit/6ddc09c665a4040862c8ac1b092d83e56406842a))
- Deps: update transitive dependencies. ([9f38091](https://github.com/slsfi/digital-edition-frontend-ng/commit/9f38091d50a5284d0bc91d5dca18ae0efc9b8f55))



## [2.4.1] – 2025-12-02

### Changed

- Deps: update `express` to 5.2.1. ([f78059c](https://github.com/slsfi/digital-edition-frontend-ng/commit/f78059cf66e0d36256f8986e2f945b0883c3410f))
- Deps (dev): update `@types/express` to 5.0.6. ([211e261](https://github.com/slsfi/digital-edition-frontend-ng/commit/211e2611816140114430cfdb22d3356f02a1631b))
- Deps (dev): update `jasmine-core` to 5.13.0. ([f78059c](https://github.com/slsfi/digital-edition-frontend-ng/commit/f78059cf66e0d36256f8986e2f945b0883c3410f))



## [2.4.0] – 2025-12-01

### Added

- Support `language` property of collection menu items. ([bbde939](https://github.com/slsfi/digital-edition-frontend-ng/commit/bbde93903dce09b3264ed345a2a88b07fcfb5fb4))

### Changed

- Deps: update `@angular/cli` to 20.3.12 and `@angular/core` to 20.3.15. ([7ac3136](https://github.com/slsfi/digital-edition-frontend-ng/commit/7ac313673d8f9fa2e9bf08e333afb81b6948b41e), [0c6fc7d](https://github.com/slsfi/digital-edition-frontend-ng/commit/0c6fc7d96b6d8b597d1516c59c4dae2540fa1b5d))
- Deps: update transitive dependencies. ([4fb05a8](https://github.com/slsfi/digital-edition-frontend-ng/commit/4fb05a831c431514fbd6a72f16a7c90e25a816c3))

### Fixed

- Generate sitemap prebuild-script: only include articles in default locale. ([bff9a2c](https://github.com/slsfi/digital-edition-frontend-ng/commit/bff9a2c78df1c1ab13fbd4eddaea5d3ad5ce8a99))
- Canonical and alternate page URLs for articles when multiple site languages. ([58a1230](https://github.com/slsfi/digital-edition-frontend-ng/commit/58a12306db67cf8d0f50b824e781825bf81d365b))
- Scroll to top button alignment on index page. ([d2af880](https://github.com/slsfi/digital-edition-frontend-ng/commit/d2af880d646180f710fe4e59fbf652ebe3070ff9))
- Introduction title in download texts modal when a collection has a custom introduction title. ([a583686](https://github.com/slsfi/digital-edition-frontend-ng/commit/a583686ac68457686f3f046bed37b0f020ad7128))



## [2.3.2] – 2025-11-22

### Changed

- Deps: update `marked` to 17.0.1. ([bd637c9](https://github.com/slsfi/digital-edition-frontend-ng/commit/bd637c9ba05433106c6126c5491259db86b1ffe3))
- Deps: update `marked-custom-heading-id` to 2.0.16. ([cff78c2](https://github.com/slsfi/digital-edition-frontend-ng/commit/cff78c2e60e78dbda4d0967f9c7530db9a7564cd))
- Refactor mobile mode check on introduction page. ([119842f](https://github.com/slsfi/digital-edition-frontend-ng/commit/119842f036d0e6b00e50590c81885aa7502c85cf))

### Fixed

- Deselecting active non-string filters in Elastic search. ([a521397](https://github.com/slsfi/digital-edition-frontend-ng/commit/a52139760270709617902cc93acb8445bfb15347))
- Year filtering in Elastic search with strict `yyyy-MM-dd` formatted `orig_date_sort` date field. Migrate the date-histogram component to zoneless-ready. ([77248e3](https://github.com/slsfi/digital-edition-frontend-ng/commit/77248e3058b72412cde7f7ea4c44e5e38d870b86))
- Case in `Language.Undefined` translation. ([d1c15b6](https://github.com/slsfi/digital-edition-frontend-ng/commit/d1c15b631acaf16be11dc8ab4175872e0c0f491f))
- Initially hide article page table of contents in mobile mode. ([2bec1ea](https://github.com/slsfi/digital-edition-frontend-ng/commit/2bec1eac3ea42c1862954b5e034101d094e7ae91))


## [2.3.1] – 2025-11-20

### Changed

- Deps: update `@angular/cli` to 20.3.11 and `@angular/core` to 20.3.13. ([9755ca8](https://github.com/slsfi/digital-edition-frontend-ng/commit/9755ca8bf8e33032820f757fb22a41c6eeb45297))

### Fixed

- Handle undefined language code in language name pipe. ([6b57fb4](https://github.com/slsfi/digital-edition-frontend-ng/commit/6b57fb40349d7c2c9402de8cc3c2b6f92653cc76))



## [2.3.0] – 2025-11-17

### Added

- Support for filtering Elastic search results by language. Activate by adding `Language` to aggregations in the `elasticSearch` part of the config. If the Elastic search term field contains a valid language code, it is displayed as the language name in the active locale language. Config example: ([36013d4](https://github.com/slsfi/digital-edition-frontend-ng/commit/36013d4136ed695258585cfacb258c58be4d41a9))

```typescript
Language: {
  terms: {
    field: "text_language",
    size: 20
  }
}
```

- Support for filtering Elastic search results by collection ID. Activate by adding `CollectionId` to aggregations in the `elasticSearch` part of the config. The title of the collection, not the ID, is displayed as the filter option name. If `multilingualCollectionTableOfContents` is set to true in the config, the collection name is displayed in the active locale language. Use this filter option instead of the collection title based `Collection` if your site has multiple locales, and the collection titles should be displayed with translated titles in the search. Config example: ([a984722](https://github.com/slsfi/digital-edition-frontend-ng/commit/a984722b50da59d2bf24fcd8bfc1b5c4a785377d))

```typescript
CollectionId: {
  terms: {
    field: "collection_id",
    size: 20
  }
}
```

### Changed

- Deps: update `@angular/cli` to 20.3.10 and `@angular/core` to 20.3.12. ([3ebcdea](https://github.com/slsfi/digital-edition-frontend-ng/commit/3ebcdeae9703a7f2dc85a09947e455fe86cb37b8))
- Deps (dev): update `@types/jasmine` to 5.1.13. ([809bfe5](https://github.com/slsfi/digital-edition-frontend-ng/commit/809bfe5861c83b7fd0c33adaff6f8ccc447e6b94))
- Deps (dev): update `@types/node` to 22.19.1. ([af22375](https://github.com/slsfi/digital-edition-frontend-ng/commit/af223750a7d9eee88a67d27ab2838706fddb5ced))
- Deps: update transitive dependencies. ([0a16a07](https://github.com/slsfi/digital-edition-frontend-ng/commit/0a16a072d15689a1cd113189b5712b97f1ffc5b7))

### Fixed

- Show only active locale articles in content grid. ([f4db839](https://github.com/slsfi/digital-edition-frontend-ng/commit/f4db8399eca124e2eaae2e6ead5cc2e6dd68deb3))
- English translations for letter sender / addressee terms. ([9909bed](https://github.com/slsfi/digital-edition-frontend-ng/commit/9909bed1f79b34920fdbc96457e8925ea3e82320))
- English translations for citing. ([730c6a8](https://github.com/slsfi/digital-edition-frontend-ng/commit/730c6a8cc18045122b09a55c9bf0234ca655f40a))
- Missing trailing slash in URL for getting variants. ([9e9cdec](https://github.com/slsfi/digital-edition-frontend-ng/commit/9e9cdec6552793db424be843620c7b8a211c91a2))



## [2.2.2] – 2025-11-11

### Changed

- Migrate static-html component to zoneless-ready. ([57c9a41](https://github.com/slsfi/digital-edition-frontend-ng/commit/57c9a41779e9caea498156b128ca7b231538d964))
- Deps: update `@angular/cli` to 20.3.9 and `@angular/core` to 20.3.10. ([a16c184](https://github.com/slsfi/digital-edition-frontend-ng/commit/a16c1845d2f2e8068708e0b709f70387570e16ba))
- Deps: update `marked` to 16.4.2. ([044fd43](https://github.com/slsfi/digital-edition-frontend-ng/commit/044fd4340c0d6076fdfd70798a9ec4959568dc68))
- Deps (dev): update `@types/node` to 22.19.0. ([71fd3a2](https://github.com/slsfi/digital-edition-frontend-ng/commit/71fd3a2c60b8158c921a6d3d50da0b8536e77381))

### Fixed

- Missing trailing slash in URL for getting manuscripts. ([7e5ccfc](https://github.com/slsfi/digital-edition-frontend-ng/commit/7e5ccfcdfab599abb2ff5bc4ba06dd46272406ca))

### Removed

- `extra_hosts` from `compose.yml`. ([4c56eca](https://github.com/slsfi/digital-edition-frontend-ng/commit/4c56eca8f7247a3c465a1ac6f898751c4f009034))



## [2.2.1] – 2025-10-31

### Added

- Bottom border to main menu home item. ([99cbf7d](https://github.com/slsfi/digital-edition-frontend-ng/commit/99cbf7de6ed93a286a6c14291c66dc425e0d0976))

### Changed

- Deps: update `@angular/cli` to 20.3.8 and `@angular/core` to 20.3.9. ([95a31f5](https://github.com/slsfi/digital-edition-frontend-ng/commit/95a31f5e2eb98b3bd54a82e36cdd8a40335c00be))
- Deps: update `marked` to 16.4.1. ([478a9db](https://github.com/slsfi/digital-edition-frontend-ng/commit/478a9db8dfbd0e4db418736a5a0fbe4f44955512))
- Deps (dev): update `@types/express` to 5.0.5. ([a560e6f](https://github.com/slsfi/digital-edition-frontend-ng/commit/a560e6f3fd27c30a1b42002936259f84233eb37c))
- Deps (dev): update `@types/jasmine` to 5.1.12. ([2b0d499](https://github.com/slsfi/digital-edition-frontend-ng/commit/2b0d499f645f2e6be0570a877e8a571b15374598))
- Deps (dev): update `@types/node` to 22.18.13. ([5099a90](https://github.com/slsfi/digital-edition-frontend-ng/commit/5099a9090be89e63e98e872f614fb76e933a0fe3))
- Deps (dev): update `jasmine-core` to 5.12.1. ([764ff99](https://github.com/slsfi/digital-edition-frontend-ng/commit/764ff994206994d8a1726b04aa7b3a8a67fdac74))

### Fixed

- Translation typo. ([17317fa](https://github.com/slsfi/digital-edition-frontend-ng/commit/17317fa13dd810b8f113e201264f1763271470fe))



## [2.2.0] – 2025-09-19

### Added

- Sticky button for scrolling the page to the top on index pages. ([7d32e71](https://github.com/slsfi/digital-edition-frontend-ng/commit/7d32e716791bbe79249b9353dc20a9b78b565688))
- CSS variable for setting the background color of the article table of contents (`--article-toc-background-color`, use with the selector `article-toc[class][class]` in `custom.scss` to modify). ([5fc2647](https://github.com/slsfi/digital-edition-frontend-ng/commit/5fc2647aa7bdde072aba1ccff120be7adc13e6af))

### Changed

- Migrate constructor-based injection to the `inject` function. ([c2f34c3](https://github.com/slsfi/digital-edition-frontend-ng/commit/c2f34c324a9fd138565500c3461a7e9a8d22ac44))
- Migrate `@Output` custom events to the `output()` API. ([a6b29bb](https://github.com/slsfi/digital-edition-frontend-ng/commit/a6b29bbd09457de9598bd414e90b12e800766962))
- Migrate `@Input` fields to the `input()` API. ([bcde34e](https://github.com/slsfi/digital-edition-frontend-ng/commit/bcde34ebf107801e58f972e012d79e3a43eb7902))
- Migrate decorator query fields to signal queries. ([661a7aa](https://github.com/slsfi/digital-edition-frontend-ng/commit/661a7aa25462eb6b18e0578e1f592a855feccbc0))
- Refactor collection text id handling. ([d1f3fb9](https://github.com/slsfi/digital-edition-frontend-ng/commit/d1f3fb93f776b41f4151134485e9db7f56ef3f87))
- Migrate constructor-based initializers to class field initializers where possible. ([8db7156](https://github.com/slsfi/digital-edition-frontend-ng/commit/8db7156782065e486b133c819b9df94ea19672b6))
- Migrate collection text page and text type components to zoneless-ready. ([0d447f4](https://github.com/slsfi/digital-edition-frontend-ng/commit/0d447f49ab9f51a3059aa6e90a609e232c27d001), [63c6558](https://github.com/slsfi/digital-edition-frontend-ng/commit/63c65585eb1b6fee2b3c5c65e328deee9bfef605), [d27561f](https://github.com/slsfi/digital-edition-frontend-ng/commit/d27561fc81b3b10cfa08d7b4d36881a8d3e7c15c), [0cf85fb](https://github.com/slsfi/digital-edition-frontend-ng/commit/0cf85fb65035465db40b8aa5089317650f58e29f), [139a22b](https://github.com/slsfi/digital-edition-frontend-ng/commit/139a22b1ec3de60695f9f9b91d3e0bd1f8ef794a), [edce529](https://github.com/slsfi/digital-edition-frontend-ng/commit/edce529b6c8f7a333588f5aa39fd6ff26e53ffd1), [53ee366](https://github.com/slsfi/digital-edition-frontend-ng/commit/53ee3666716036713b262df5a23bdb773608677c), [e5ae394](https://github.com/slsfi/digital-edition-frontend-ng/commit/e5ae394e99b9800273d1d239e9960f4d77fd52d8), [ebc8e9e](https://github.com/slsfi/digital-edition-frontend-ng/commit/ebc8e9e856f0f9aac07163e2dfbd465d108059d2))
- Migrate view options to signals API. ([3100e0a](https://github.com/slsfi/digital-edition-frontend-ng/commit/3100e0aa0a6d23df435388cd477106410a78a7ac))
- Migrate menu components to zoneless-ready. ([eaf1e4a](https://github.com/slsfi/digital-edition-frontend-ng/commit/eaf1e4a6a071ddbe4a9fe1619d396f84fbf9d2bf), [d9bacce](https://github.com/slsfi/digital-edition-frontend-ng/commit/d9bacce254414f8f440c783bc4d76f0f2e8b91d6), [9d9aa97](https://github.com/slsfi/digital-edition-frontend-ng/commit/9d9aa97a4d586d70956f0bae0446e57b8e1b92f8))
- Structure constructors according to Angular style guide. ([5296a6a](https://github.com/slsfi/digital-edition-frontend-ng/commit/5296a6a35e7efc4a7daba419295914df883b9365))
- Untrack non-dependent effect signals in collection text components. ([38f05f4](https://github.com/slsfi/digital-edition-frontend-ng/commit/38f05f42113e724d211c1e48a172242ee87c33dd))
- Read signals directly in templates without Observable-wrapping. ([1ab042f](https://github.com/slsfi/digital-edition-frontend-ng/commit/1ab042f33807e6d0fe55a346c3e478f25c146aef))
- Cache Markdown pages’ menu tree requests. ([2df547e](https://github.com/slsfi/digital-edition-frontend-ng/commit/2df547e58d3b74f32011e04e95be538ca4cb6b04))
- Deps: update `@angular/cli` to 20.3.2 and `@angular/core` to 20.3.1. ([8115865](https://github.com/slsfi/digital-edition-frontend-ng/commit/811586529b10f82c6d795c586deb464505db506c), [06961b5](https://github.com/slsfi/digital-edition-frontend-ng/commit/06961b5fe5f08ed6558e4e2aeae737d95020beff), [4e98dd6](https://github.com/slsfi/digital-edition-frontend-ng/commit/4e98dd6c26f78212fc2cb7b31ce453d1fd75fa7c))
- Deps: update `marked` to 16.3.0. ([fab58ce](https://github.com/slsfi/digital-edition-frontend-ng/commits/main/?after=2aa99ef6f3361fc3c8ef66496964fa9562b8a28e+34), [227e414](https://github.com/slsfi/digital-edition-frontend-ng/commit/227e4146589d4a92046a780b5dc0aa7c52563e99))
- Deps (dev): update `jasmine-core` to 5.10.0. ([a8f3600](https://github.com/slsfi/digital-edition-frontend-ng/commit/a8f3600a327a0b8f533015bf9f8811eb5f499375))
- Deps (dev): update `@types/jasmine` to 5.1.9. ([d69179f](https://github.com/slsfi/digital-edition-frontend-ng/commit/d69179fe87f2d7daf315045c886a520fb9a48c1e))
- Deps (dev): update `@types/node` to 22.18.6. ([a28fa9b](https://github.com/slsfi/digital-edition-frontend-ng/commit/a28fa9b2427db507ca0925c9684fceb3a7025f84), [79974cc](https://github.com/slsfi/digital-edition-frontend-ng/commit/79974cc89e6533ae8e02f10c630e11a657305648))
- Deps: update transitive dependencies. ([325da14](https://github.com/slsfi/digital-edition-frontend-ng/commit/325da142d3c42355c3e8747164e9d81987d531c5), [77e7f73](https://github.com/slsfi/digital-edition-frontend-ng/commit/77e7f7371285c859ef5183161a5f8905e0f38454))

### Fixed

- Error message for missing collection text comments. ([f1ff88a](https://github.com/slsfi/digital-edition-frontend-ng/commit/f1ff88a9b5fa4f519cffffc5113d9e8fe8fe66ab))
- Broken relative non-fragment links in the legend component. ([73f3441](https://github.com/slsfi/digital-edition-frontend-ng/commit/73f34412f7b1772c5f47ee3ee8faa23e823b7475))
- The selected text title in the text-select-wrapper (facsimiles, manuscripts and variants) is enclosed in a `<div>` rather than a `<h3>` for improved semantics. ([4c54901](https://github.com/slsfi/digital-edition-frontend-ng/commit/4c54901d081ba205bd33de3e80aabe41725b64d9))
- Current text title in text-changer for non-ToC text positions. ([540c1b1](https://github.com/slsfi/digital-edition-frontend-ng/commit/540c1b143e5eca807fc1151b1c75f1e8a42a06a7))
- Selected menu item in the collection side menu for non-ToC text positions. ([49d11cf](https://github.com/slsfi/digital-edition-frontend-ng/commit/49d11cf3022d917c6631152048f5d9ad104e5669))
- Consistent naming of files containing models. ([fbf190d](https://github.com/slsfi/digital-edition-frontend-ng/commit/fbf190d4c3563852911a199d458ae90ca5e21697))
- Gallery item model mapping. ([b9943b5](https://github.com/slsfi/digital-edition-frontend-ng/commit/b9943b56650992bbe75d58e272c37162eca7d6e8))
- Accessible labels for text changer links in mobile mode. ([2aa99ef](https://github.com/slsfi/digital-edition-frontend-ng/commit/2aa99ef6f3361fc3c8ef66496964fa9562b8a28e))



## [2.1.1] – 2025-08-12

### Fixed

- Include articles in sitemap. ([eb3a0ff](https://github.com/slsfi/digital-edition-frontend-ng/commit/eb3a0ffe5d9c9adb30af335ea02226d72140870c))



## [2.1.0] – 2025-08-12

### Added

- Support for Markdown/HTML-based article pages (see details and instructions below). ([85bbde9](https://github.com/slsfi/digital-edition-frontend-ng/commit/85bbde9b77b65fd9429a38bd87e7200e149afeb0))

### Changed

- Refactor ebooks listing in main side menu. ([0861b93](https://github.com/slsfi/digital-edition-frontend-ng/commit/0861b933fcfb29eabc30293aced8cf3f3aabdd05))
- Deps (dev): update `@types/node` to 22.17.1. ([28542ae](https://github.com/slsfi/digital-edition-frontend-ng/commit/28542ae81d00b3ed6bc9a4355195781296269c1b))
- Deps: update `@angular/cli` to 20.1.5 and `@angular/core` to 20.1.6. ([19c9fbb](https://github.com/slsfi/digital-edition-frontend-ng/commit/19c9fbb027004e69a83d5c4d1fbe7ae01f982beb))
- Deps: update transitive dependencies. ([9a80852](https://github.com/slsfi/digital-edition-frontend-ng/commit/9a808521bb84507b05ba2a1307a7c94e6c851154))

### Fixed

- Incorrect generation of ebook router links. ([01e0454](https://github.com/slsfi/digital-edition-frontend-ng/commit/01e04549c79287a37138110c3efb354b14e58aa0))

### Details and usage instructions for article pages

#### File structure

- Articles must be stored as `.md` files in the `md` folder on the backend (just like about pages).
- The containing folder must:
  - Be prefixed with a numeric ID (e.g., `04 - Articles`).
  - Have an ID that does not conflict with any fixed IDs for other `md` folders.
- Individual article files must:
  - Be prefixed with IDs to determine their order (e.g., `01 - Title of article 1.md`, `02 - Title of article 2.md`).

#### Metadata

Metadata about articles must be defined in the `config`, for example:

```typescript
export const config: Config = {
  /*...*/
  articles: [
    {
      id: "04-01",
      language: "sv",
      routeName: "brod-och-bot",
      title: "Bröd och bot. Hushållsböcker och receptsamlingar under det långa 1700-talet",
      coverURL: "assets/images/covers/cover_norrback-brod-och-bot_epub.jpg",
      enableTOC: true,
      downloadOptions: [
        {
          url: "https://urn.fi/URN:ISBN:978-951-583-582-6",
          label: ""
        }
      ]
    }
  ],
  /*...*/
}
```

- `id` (required): Folder ID + article ID, joined with `-`.
- `language` (required): Language code of the subfolder.
- `routeName` (required): URL-safe name (0-9, a-zA-Z, -, _).
- `title` (optional): Overrides title from filename. Must be provided if articles are shown in the content grid.
- `coverURL` (optional): Image file path for content grid.
- `enableTOC` (optional): Generate table of contents from headings (default: `true`).
- `downloadOptions` (optional): An array of objects with two keys: `url` and `label`. If only one download URL is given, `label` may be an empty string. Currently, only one download option is supported.

#### Additional `config` options

```typescript
article: {
  showTextDownloadButton: false,
  showURNButton: false
},
component: {
  contentGrid: {
    includeArticles: false
  },
  mainSideMenu: {
    items: {
      articles: false
    },
    ungroupArticles: false
  }
}
```

By default, articles are grouped in the main side menu under a heading based on their backend folder name. To ungroup them and have them appear directly in the side menu, set `component.mainSideMenu.ungroupArticles` to `true`.



## [2.0.0-production.1] – 2025-08-07

### Changed

- Update to base version [`2.0.0`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/2.0.0) from upstream, original repository. ([6c86514](https://github.com/slsfi/vonwright-frontend/commit/6c86514a9af269eff107e918fdd45a33f897864c))



## [2.0.0] – 2025-08-05

> [!IMPORTANT]
> This release includes breaking changes that are detailed further below.

### Added

- Site title to the top menu bar with link to the home page. ([7065613](https://github.com/slsfi/digital-edition-frontend-ng/commit/7065613e60e0f4f7dbd361128be7577e67cb801f))
- Home button to main side menu as an always present menu item. ([1f16c59](https://github.com/slsfi/digital-edition-frontend-ng/commit/1f16c59beaa2b3eee35f5762b947f1a3e7b98bb0))
- Search button to main side menu. Can be toggled with the boolean config option `component.mainSideMenu.items.search`. ([4f792b4](https://github.com/slsfi/digital-edition-frontend-ng/commit/4f792b4eb3de10470cc3d9ad592b7dd7023c8a2b))

### Fixed

- Finnish translation for `BasicActions.DontShowAgain`. ([b58868c](https://github.com/slsfi/digital-edition-frontend-ng/commit/b58868cb440349317494a34b0759220d4363bfeb))

### Changed

- Align supported browsers with Angular 20. ([818acae](https://github.com/slsfi/digital-edition-frontend-ng/commit/818acae7faa4bf628429fbc93ba48de769a7f40d), [88566ae](https://github.com/slsfi/digital-edition-frontend-ng/commit/88566ae1e051a9391a4ba49ee438e8b356c511d9))
- Use Node.js 22 and align supported Node.js versions with Angular 20. ([184e67b](https://github.com/slsfi/digital-edition-frontend-ng/commit/184e67b9c74c2c6e4b20c80c6072eb15aacae969))
- Make the Angular server compatible with Express 5. ([bd83c11](https://github.com/slsfi/digital-edition-frontend-ng/commit/bd83c113a33cecb0cef33e77865e752a52e29936))
- Migrate Sass `@import` to Dart Sass 3.0 compatible `@use` structure. ([c7492d8](https://github.com/slsfi/digital-edition-frontend-ng/commit/c7492d8dbcb0c9e073a185b9b0150f62033ef95e))
- Optimize margins between top menu bar items on small screens. ([9e66b57](https://github.com/slsfi/digital-edition-frontend-ng/commit/9e66b57a4687902e0faedae66642c64376012cbb))
- Update `/ebook/` routes to use `/ebook/{extension}/{filename}` format. Requests to the old routes with `/ebook/{filename}.{extension}` format are redirected. ([a6c1cf8](https://github.com/slsfi/digital-edition-frontend-ng/commit/a6c1cf8f11dfc6945a30eb4ad51763f0da2a3a2a))
- Deps: update `@angular/cli` and `@angular/core` to 20.1.4. ([12154a0](https://github.com/slsfi/digital-edition-frontend-ng/commit/12154a0527a70bf1b9870df2b1de55587c7e5499), [28972c1](https://github.com/slsfi/digital-edition-frontend-ng/commit/28972c15c2a4482c910561d60843f00eebe1dbf1))
- Deps: update `express` to 5.1.0. ([bd83c11](https://github.com/slsfi/digital-edition-frontend-ng/commit/bd83c113a33cecb0cef33e77865e752a52e29936))
- Deps: update `marked` to 16.1.2. ([ef0b6fe](https://github.com/slsfi/digital-edition-frontend-ng/commit/ef0b6fe7580cc9f9ec7374e185954a1c76001d4e), [fe1dbdc](https://github.com/slsfi/digital-edition-frontend-ng/commit/fe1dbdca9eff487c05db57c48f1b70a27b06385c))
- Deps: update `marked-footnote` to 1.4.0. ([07de434](https://github.com/slsfi/digital-edition-frontend-ng/commit/07de434c9f2313fad5f80e4bb77236d98b1bb112))
- Deps: update transitive dependencies. ([afeb221](https://github.com/slsfi/digital-edition-frontend-ng/commit/afeb221cd6d068a177c909e159a353a7b80e62a4))
- Deps (dev): update `@types/express` to 5.0.3. ([bd83c11](https://github.com/slsfi/digital-edition-frontend-ng/commit/bd83c113a33cecb0cef33e77865e752a52e29936))
- Deps (dev): update `@types/node` to 22.17.0. ([fbe944e](https://github.com/slsfi/digital-edition-frontend-ng/commit/fbe944ec98d909c7b9c92872a51a0e28c03ef586), [79b32e8](https://github.com/slsfi/digital-edition-frontend-ng/commit/79b32e81a3d7ef819044d7c4c3b5a36250d79eb9))
- Deps (dev): update `jasmine-core` to 5.9.0. ([7945ce5](https://github.com/slsfi/digital-edition-frontend-ng/commit/7945ce5e701391d6c4d311c77641ef1be9c7db93))
- Deps (dev): update `gzipper` to 8.2.1. ([2effc10](https://github.com/slsfi/digital-edition-frontend-ng/commit/2effc10880c4a6b85fd79b31cdff673ff2e3cec0))
- Replace deprecated `@angular/platform-browser-dynamic` package with functions from `@angular/platform-browser`. ([bfb367a](https://github.com/slsfi/digital-edition-frontend-ng/commit/bfb367a6141078a73e7c5cad6fb99e56fd433167))

### Removed

- Style rule `.teiComment.noteReference` from `_tei-comments.scss`. ([2ec187e](https://github.com/slsfi/digital-edition-frontend-ng/commit/2ec187e9d0f53673f5d9c0f54761a24f916bfc05))
- Site logo from top menu bar. ([0743be0](https://github.com/slsfi/digital-edition-frontend-ng/commit/0743be03c0e6c0e3a7e33bfe23b685a1fcc04ecb))
- Home button from top menu bar. ([b04a7de](https://github.com/slsfi/digital-edition-frontend-ng/commit/b04a7de483f869ed67684c3ddc662b3dddcf37a4))
- Reference button from top menu bar. ([be9fa58](https://github.com/slsfi/digital-edition-frontend-ng/commit/be9fa587ebe0ca7890b6e4704dd0b60385f5b145))
- The integrated EPUB-viewer. ([196daad](https://github.com/slsfi/digital-edition-frontend-ng/commit/196daade80f6358db257467e4140e3660a400c4a), [6454a1b](https://github.com/slsfi/digital-edition-frontend-ng/commit/6454a1bc972ddac86b6c6a6f2222c1161d3b8857), [f0bf83b](https://github.com/slsfi/digital-edition-frontend-ng/commit/f0bf83b2a45e0fdd7c9a174a93470c6db6ed0657))

### !!! Breaking changes !!!

This is a detailed account of the breaking changes in this release:

- Drop support for Node.js 18. Supported Node.js versions are ^20.19.0 || ^22.12.0 || ^24.0.0. The GitHub Actions build system will install Node.js 22 for future builds.
- The style rule `.teiComment.noteReference` for references after comment notes has been removed from `_tei-comments.scss`. Projects that need the rule should add it to `custom.scss` instead:
```css
div.tei .teiComment.noteReference {
  display: block;
  font-size: 0.85em;
  line-height: 1.55;
  margin-top: 0.5em;
}
```
- Many `@import` rules in `global.scss` have been replaced with `@include meta.load-css()` in order to prepare the code base for future Dart Sass updates. As a consequence, customizations to `global.scss` will conflict with this release:
    - Modifying imported font files should still be done in `global.scss`: use `@include meta.load-css()` instead of `@import` to include SCSS files with `@font-face` rules; to disable any of the four built-in fonts, comment out the respective `@include` lines.
    - Modifying TEI styles and styles for info-overlays and tooltips is no longer done in `global.scss`: instead, comment out the `@use` lines for the unused features from `theme/_inc-global-tei.scss` and `theme/_inc-global-optional.scss`.
- Remove the option to show a logo to the right in the top menu bar. The config options controlling the appearance of the logo have been removed from `config.ts`: `showSiteLogo`, `siteLogoDefaultImageURL`, `siteLogoMobileImageURL`, `siteLogoLinkURL`, `siteLogoDimensions`.
- Remove `component.mainSideMenu.items.home` from the config. The home button is always shown in the main side menu.
- Remove the option to show the ”refer to edition” button in the top menu bar. The config option `component.topMenu.showURNButton` has been removed.
- Remove support for viewing EPUB-files integrated in the web app. Integrated PDF-files are still supported.



## [1.8.2-production.1] – 2025-08-07

### Changed

- Update to base version [`1.8.2`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.8.2) from upstream, original repository. ([2418026](https://github.com/slsfi/vonwright-frontend/commit/2418026648b22cf6421fd884e53213e38e236ddb))



## [1.8.2] – 2025-06-24

### Fixed

- Extraction of introduction table of contents when HTML contains newlines. ([c6c22c2](https://github.com/slsfi/digital-edition-frontend-ng/commit/c6c22c25bc5a10a7c857cea3d0dbe3f4e6e35742))
- Document title on positioned introduction page. ([f8469b1](https://github.com/slsfi/digital-edition-frontend-ng/commit/f8469b16a32032d2f6ef8c5478a13c45847b8636))
- Handle missing collection table of contents gracefully. ([cab4d0c](https://github.com/slsfi/digital-edition-frontend-ng/commit/cab4d0c58d13d8195a328ca3ec4b349ff2415ae6))

### Changed

- Improve readability and performance of the collection side menu component. ([7066ef1](https://github.com/slsfi/digital-edition-frontend-ng/commit/7066ef10adbdfd9dc5b082b3086e28e9abe9de76))
- Improve readability and performance of the main side menu component. ([d9f46ee](https://github.com/slsfi/digital-edition-frontend-ng/commit/d9f46eea181bd4c138edd1a97c0702398c5ea554))



## [1.8.1] – 2025-06-23

### Fixed

- Error messages on failed loading of foreword and introduction pages. ([7abca16](https://github.com/slsfi/digital-edition-frontend-ng/commit/7abca16296c4505848776374e756379d06ae73c1))
- Title of explanatory notes in the info-overlay component on the collection text page. ([2b3d5ba](https://github.com/slsfi/digital-edition-frontend-ng/commit/2b3d5ba9e9ebdc572534c549ad6b3b54379b8564))



## [1.8.0] – 2025-06-23

### Added

- Config option `config.component.mainSideMenu.defaultExpanded` to expand the main menu items with children by default when set to `true`. Defaults to `false`. ([45930e6](https://github.com/slsfi/digital-edition-frontend-ng/commit/45930e6dcb2b1e69ed5c76c9ce534e0a40f387af))
- Support for custom names for the collection frontmatter pages (cover, title, foreword and introduction). By default, all collections have the same names for the frontmatter pages, set in the translation files in `src/locale/`. The names of these pages can now be set differently for each collection in the JSON table of contents (ToC) files of the collections. The root object in the JSON ToC-files can optionally take the keys `coverPageName`, `titlePageName`, `forewordPageName` and `introductionPageName`. If any of these are set (i.e. have truthy values), those page names are used instead of the default ones. ([f98b6f4](https://github.com/slsfi/digital-edition-frontend-ng/commit/f98b6f41b861605ef692e3a23fa750c34a1fc1b5)) Example of a JSON ToC-file where the introduction page of a particular collection has a non-default name:

```json
{
  "text": "About Wittgenstein",
  "collectionId": "225",
  "type": "title",
  "introductionPageName": "G.H. von Wright as a Gateway to Wittgenstein",
  "children": []
}
```

- Config option `config.page.text.variantViewOptions` to allow the user to control the type of variation that is displayed in variant texts. It has two properties: `showVariationTypeOption`, which is a boolean used to control if the view option should be shown or not (defaults to `false`), and `defaultVariationType`, which is a string used to set the variation type that is shown by default. Possible values include `all` (default) for displaying all variation types, `sub` for displaying only substantial/significant variation, and `none` for hiding all variation highlighting. ([e6ae4d3](https://github.com/slsfi/digital-edition-frontend-ng/commit/e6ae4d340c6e61ea59a451bfcb27e7d8f1b5ec72#diff-b0bf11efc4756fd809b5ba1d2cc58847e1e61af9ca9215b394c86cee16de8498)) Example:

```typescript
export const config: Config = {
  /*...*/
  page: {
    /*...*/
    text: {
      /*...*/
      variantViewOptions: {
        showVariationTypeOption: true,
        defaultVariationType: "sub"
      },
      /*...*/
    },
    /*...*/
  },
  /*...*/
}
```

### Fixed

- Clear search field on home page after query, so that when navigating back to the home page, the search field is empty. ([040fd83](https://github.com/slsfi/digital-edition-frontend-ng/commit/040fd83ca9b9e721acdee5dc4e803b7ecb9fff16))
- Preserve selected facsimile collection on text change. ([9f645ca](https://github.com/slsfi/digital-edition-frontend-ng/commit/9f645cacbcfda48a008d9621e0a34fef27a775a0))
- Parsing of `itemId` to router links when position but no chapter segment is present. ([992988c](https://github.com/slsfi/digital-edition-frontend-ng/commit/992988c7c6c776e5163e3068cce3672ca1fcabb1))
- Localization of back to reference labels of footnotes in Markdown texts. ([4dabdcb](https://github.com/slsfi/digital-edition-frontend-ng/commit/4dabdcb9aab057ff3e52c5b095aa66f0bec494dd))

### Changed

- Update README. ([cb30c5c](https://github.com/slsfi/digital-edition-frontend-ng/commit/cb30c5c79839d882ff689b8d5cd831116fdf8060), [671f6c6](https://github.com/slsfi/digital-edition-frontend-ng/commit/671f6c63e693f6b52814e345d6ab19fd9d0d368b))
- Deps: update `@angular/cli` to 19.2.15 and `@angular/core` to 19.2.14. ([4694863](https://github.com/slsfi/digital-edition-frontend-ng/commit/46948634efbd98d3da939e634356f856558cf0b2))
- Deps: update `marked-footnote` to 1.3.0. ([f34a364](https://github.com/slsfi/digital-edition-frontend-ng/commit/f34a364cbbdc12d914acbf7625a2337a40913b96))
- Deps: update transitive dependencies. ([a410da3](https://github.com/slsfi/digital-edition-frontend-ng/commit/a410da348fc1272a0e3183dfb9b31b90e28d93b7))
- Deps (dev): update `@types/express` to 4.17.23. ([542b9a3](https://github.com/slsfi/digital-edition-frontend-ng/commit/542b9a3de1bb16229b4ea3e7001a086a218cfa2e))
- Deps (dev): update `@types/node` to 20.19.1. ([ef3e2a9](https://github.com/slsfi/digital-edition-frontend-ng/commit/ef3e2a9cc25dd8d7cdc9e52041bb5f9c767271c9))
- Deps (dev): update `jasmine-core` to 5.8.0. ([a45cd26](https://github.com/slsfi/digital-edition-frontend-ng/commit/a45cd26bdbffc2b733a3c15cdaf0fe62ae099184))
- Deps (dev): update `ng-extract-i18n-merge` to 2.15.1. ([9eaf5b7](https://github.com/slsfi/digital-edition-frontend-ng/commit/9eaf5b780c36654b4f2194d73302bfd4be8b1070))



## [1.7.0] – 2025-06-07

### Added

- Config option `config.collections.frontMatterPageDisabled` with `cover`, `title`, `foreword` and `introduction` as keys, each taking an array of collection IDs as numbers, to disable the respective frontmatter page of the specified collections. This can be used to disable frontmatter pages of some collections, even though the default is to have them enabled (through `config.collections.frontMatterPages`). For example, to disable the cover and introduction pages of just collections with IDs 1 and 2, and having them enabled for all other collections, you would define: ([c4cc376](https://github.com/slsfi/digital-edition-frontend-ng/commit/c4cc3760fd520b53b7023650cfa3f2c0d6023103), [b887ae8](https://github.com/slsfi/digital-edition-frontend-ng/commit/b887ae86c1eff24b7b37b07bc8bc37e2a48d4605))

```typescript
export const config: Config = {
  /*...*/
  collections: {
    /*...*/
    frontMatterPages: {
      cover: true,
      title: true,
      foreword: true,
      introduction: true
    },
    frontMatterPageDisabled: {
      cover: [1, 2],
      title: [],
      foreword: [],
      introduction: [1, 2]
    },
    /*...*/
  },
  /*...*/
}
```

- Config option `config.page.text.viewTypeDisabledCollections` with the collection text page view types `readingtext`, `comments`, `facsimiles`, `manuscripts`, `variants`, `illustrations`, `legend` and `metadata` as keys, each taking an array of collection IDs as numbers, to disable the respective view type of the specified collections. This can be used to disable particular view types for some collections, even though the default is to have them enabled (through `config.page.text.viewTypes`). For example, to disable `facsimiles` and `variants` view types of just collections with IDs 1 and 2, and having them enabled for all other collections, you would define: ([aac0877](https://github.com/slsfi/digital-edition-frontend-ng/commit/aac08771a79b739eab70774f95faf7fd754ba0b1), [c703dfc](https://github.com/slsfi/digital-edition-frontend-ng/commit/c703dfc65785d674fc7ad7be87d33b255168d4c3))

```typescript
export const config: Config = {
  /*...*/
  page: {
    /*...*/
    text: {
      /*...*/
      viewTypes: {
        showAll: true,
        readingtext: true,
        comments: true,
        facsimiles: true,
        manuscripts: true,
        variants: true,
        illustrations: true,
        legend: true,
        metadata: true
      },
      viewTypeDisabledCollections: {
        readingtext: [],
        comments: [],
        facsimiles: [1, 2],
        manuscripts: [],
        variants: [1, 2],
        illustrations: [],
        legend: [],
        metadata: []
      }
    },
    /*...*/
  },
  /*...*/
}
```

### Fixed

- Add throttling and retries to prebuild scripts to prevent backend overload. ([4b57519](https://github.com/slsfi/digital-edition-frontend-ng/commit/4b575195560282eb27398b0c165f086ee22b785f), [3774ad6](https://github.com/slsfi/digital-edition-frontend-ng/commit/3774ad61a93508cbf0356d45392d7ccb168ffc63), [b694671](https://github.com/slsfi/digital-edition-frontend-ng/commit/b6946714f4f9ebaea8de9994848f0daae199c900))

### Changed

- Deps: update `marked` to 15.0.12. ([48ffd64](https://github.com/slsfi/digital-edition-frontend-ng/commit/48ffd64abf25cc66492782fea99a3eefed5a29d7))
- Deps: update `zone.js` to 0.15.1. ([da67c52](https://github.com/slsfi/digital-edition-frontend-ng/commit/da67c52fce7684ba6da1691e5527a3b62e3cefac))
- Deps (dev): update `@types/node` to 20.19.0. ([16f43e6](https://github.com/slsfi/digital-edition-frontend-ng/commit/16f43e68cf729bee0968c5e48749a76b82173e59))



## [1.6.5-production.1] – 2025-05-19

### Changed

- Update to base version [`1.6.5`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.6.5) from upstream, original repository. ([fb250ec](https://github.com/slsfi/vonwright-frontend/commit/fb250ecdfb84a63d72b8e301ad99d24a63e88880))



## [1.6.5] – 2025-05-19

> [!IMPORTANT]
> This release includes a critical fix to a bug introduced in version [1.6.0](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.6.0). Projects on versions 1.6.0–1.6.4 are adviced to update as soon as possible.

### Fixed

- Add `marked-footnote` extension to local instance of `marked` in `markdown.service.ts`. Adding it to the global instance causes the app to hang over time. ([707e5d7](https://github.com/slsfi/digital-edition-frontend-ng/commit/707e5d7027da77540fe707ea44d5fec0a6724821))

### Changed

- Deps: update `@angular/cli` to 19.2.12 and `@angular/core` to 19.2.11. ([a3f0220](https://github.com/slsfi/digital-edition-frontend-ng/commit/a3f02201cbeb168542b972e5338339621dc54c4d))
- Deps (dev): update `@types/node` to 20.17.48. ([d6b2772](https://github.com/slsfi/digital-edition-frontend-ng/commit/d6b27729eb4d7fab28177c6648509cd0904c5220))



## [1.6.4] – 2025-05-14

### Fixed

- SSR of ebooks in pdf-format blocked. ([0cff40a](https://github.com/slsfi/digital-edition-frontend-ng/commit/0cff40af045b7d85d35147ad860232f6648c1930))

### Changed

- Deps (dev): update `@types/node` to 20.17.47. ([ed89e0c](https://github.com/slsfi/digital-edition-frontend-ng/commit/ed89e0c1667bd90e25accac677cd0700c8f77475))



## [1.6.3-production.1] – 2025-05-14

### Changed

- Update disallow rules in `robots.txt`. ([56db43a](https://github.com/slsfi/vonwright-frontend/commit/56db43ac1c7bf54c7f5b15e8e173fca81f96cd11))
- Merge release [`v1.6.3`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.6.3) from upstream, original repository into `production` branch. ([7fb618a](https://github.com/slsfi/vonwright-frontend/commit/7fb618a829bee03279e59ab5dff68acc4a1861c5))



## [1.6.3] – 2025-05-13

> [!NOTE]
> This release increases the proxy buffer size in `nginx` to a total of 384 KB per request (`24 16k`). For projects where the majority of SSR HTML is larger than that, it might be useful to increase the buffer size even more, for example to `32 16k` (corresponding to a total of 512 KB per request). This prevents `nginx` from buffering large requests on disk, but might have other trade offs.

### Changed

- Optimize SSR asset handling and clarify routing logic in `server.ts`. ([a223a4a](https://github.com/slsfi/digital-edition-frontend-ng/commit/a223a4abcf8c854d17a2d1b85e2e39a00fb276b7))
- Increase proxy buffer sizes in `nginx` config to reduce disk buffering for large SSR pages. ([0bfda62](https://github.com/slsfi/digital-edition-frontend-ng/commit/0bfda62dba88b838bfe9ef586e8a7954a880c6a3))
- Optimize cache control of static files in `nginx` config. ([ff3f496](https://github.com/slsfi/digital-edition-frontend-ng/commit/ff3f4965bcab9b11551c4e9fadcc0344c4131c06))
- Update dependency notes in docs. ([3483c23](https://github.com/slsfi/digital-edition-frontend-ng/commit/3483c235e13db7127f1042b0dcdb9dc3398680a5))
- Update `nginx` to 1.28.0. ([00d1a6e](https://github.com/slsfi/digital-edition-frontend-ng/commit/00d1a6ec8beb9a41fc5a031cb2da8f22ca5c4325))
- Deps: update `@angular/cli` to 19.2.11 and `@angular/core` to 19.2.10. ([2bab396](https://github.com/slsfi/digital-edition-frontend-ng/commit/2bab396b55b2ab136db97fd2ad2449927720c673))
- Deps (dev): update `@types/jasmine` to 5.1.8. ([1c549fb](https://github.com/slsfi/digital-edition-frontend-ng/commit/1c549fb83be9af82f5fc6f99cb3c5d7bc8f0c359))
- Deps (dev): update `@types/node` to 20.17.46. ([19e7c6f](https://github.com/slsfi/digital-edition-frontend-ng/commit/19e7c6f1596bcf402da7e2fec977557b4e5c4f1c))



## [1.6.2] – 2025-05-05

> [!NOTE]
> This release, in spite of being a patch release, might introduce breaking changes for projects that have customized the Angular HTML templates, as it contains a migration to the new Angular control flow syntax.

### Changed

- Defer loading of the text-legend component. ([a672d5d](https://github.com/slsfi/digital-edition-frontend-ng/commit/a672d5d549995100eb51ec0336cd87fdd98a71b6))
- Defer loading of the variants component. ([9b79c42](https://github.com/slsfi/digital-edition-frontend-ng/commit/9b79c42dbc5572f87dea59d470b63a3c7d8b63dc))
- Migrate templates to new Angular control flow syntax. ([a237511](https://github.com/slsfi/digital-edition-frontend-ng/commit/a237511cffe3751a7828f14123f78fe7bd989a1b))
- Load index list data in SSR only when named entity modal not shown. ([d64ad09](https://github.com/slsfi/digital-edition-frontend-ng/commit/d64ad0905f1a44eb793f22a90cc661ec26c06cb2))
- Deps: update `@angular/cli` to 19.2.10 and `@angular/core` to 19.2.9. ([314bf2c](https://github.com/slsfi/digital-edition-frontend-ng/commit/314bf2c26e5f103725c4e2970c5ea9afe5849a93))
- Deps (dev): update `jasmine-core` to 5.7.1. ([9ba2111](https://github.com/slsfi/digital-edition-frontend-ng/commit/9ba2111683039728cf36ee4e79ad58cf43667c75))

### Fixed

- Occurrences accordion: guard against empty collection ToC, and ensure ToC subscription completes. ([f4f871f](https://github.com/slsfi/digital-edition-frontend-ng/commit/f4f871f0712853d6661e431a68bb1121b149f677))



## [1.6.1] – 2025-04-29

- Deps: update `@angular/cli` to 19.2.9 and `@angular/core` to 19.2.8. ([45f6c18](https://github.com/slsfi/digital-edition-frontend-ng/commit/45f6c182a4cf2097c99a94f72e467d00e2ff5096))
- Deps: update `marked` to 15.0.11. ([2f749b2](https://github.com/slsfi/digital-edition-frontend-ng/commit/2f749b2ca4dd16ac70314e59c4a97fabd9268898))
- Deps (dev): update `@types/node` to 20.17.32. ([c09b87f](https://github.com/slsfi/digital-edition-frontend-ng/commit/c09b87f8e3c53b5c7414058919c4277f7925bfe0))



## [1.6.0] – 2025-04-11

### Added

- Support for [GFM footnotes](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#footnotes) in Markdown on About-pages. ([02e314f](https://github.com/slsfi/digital-edition-frontend-ng/commit/02e314f5d10239843aca3ea9a61a485ab35b5ac9))

### Changed

- Truncate console error message when loading of static collection TOC fails. ([13eb19c](https://github.com/slsfi/digital-edition-frontend-ng/commit/13eb19c95829718e64c974c178114f8fbc284563))
- Adjust CSS of Markdown content. ([9cb8e82](https://github.com/slsfi/digital-edition-frontend-ng/commit/9cb8e82b1690f5651852991360cb5c477ea09850))



## [1.5.8] – 2025-04-11

### Changed

- Deps: update `@angular/cli` to 19.2.7 and `@angular/core` to 19.2.6. ([4ecd3b9](https://github.com/slsfi/digital-edition-frontend-ng/commit/4ecd3b9c59017cc37211b08d6ae7a5e7a3801f5f))
- Deps: update `marked` to 15.0.8. ([30e1f6e](https://github.com/slsfi/digital-edition-frontend-ng/commit/30e1f6e5b1a965074319d09d5d3ed34b5d7ab2cd))
- Deps (dev): update `@types/node` to 20.17.30. ([177a396](https://github.com/slsfi/digital-edition-frontend-ng/commit/177a39618fc32c71d10d320ec605538670336474))
- Deps (dev): update `browser-sync` to 3.0.4. ([817a855](https://github.com/slsfi/digital-edition-frontend-ng/commit/817a855e38583e3bc2e747623ff3c000ca694311))
- Deps (dev): update `typescript` to 5.8.3. ([3bb38ec](https://github.com/slsfi/digital-edition-frontend-ng/commit/3bb38eca71fb5f3473a3407692270eaa38f4ab19))

### Fixed

- Prebuild-scripts: handle 404 responses from API. ([e37f6ad](https://github.com/slsfi/digital-edition-frontend-ng/commit/e37f6ad6f1d28993dda3f4eaced45efecb31ae33))



## [1.5.7-production.1] – 2025-03-17

### Changed

- Merge release [`v1.5.7`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.5.7) from upstream, original repository into `production` branch. ([7e53a85](https://github.com/slsfi/vonwright-frontend/commit/7e53a8595886a94633c9da08e6c726b91aeb8876))



## [1.5.7] – 2025-03-17

### Changed

- Update `nginx` to 1.26.3. ([7b2416c](https://github.com/slsfi/digital-edition-frontend-ng/commit/7b2416cd36bb97f92ea2d89065451fb3d5c3e258))
- Deps: update `@angular` to 19.2.x. ([59707a5](https://github.com/slsfi/digital-edition-frontend-ng/commit/59707a5099d426c5895b0aa8064e90c213509fab))
- Deps: update `htmlparser2` to 10.0.0. ([64a0e06](https://github.com/slsfi/digital-edition-frontend-ng/commit/64a0e0611ee71dbfcae3cd4c6fb15c2746ab0012))
- Deps: update `marked` to 15.0.7. ([37489dd](https://github.com/slsfi/digital-edition-frontend-ng/commit/37489dd40c9735684aaad3d7d293c082ab7299d4))
- Deps: update `rxjs` to 7.8.2. ([a481646](https://github.com/slsfi/digital-edition-frontend-ng/commit/a481646ad4ce3b26a51e7e2c3ac665950c1cc6d7))
- Deps (dev): update `@types/jasmine` to 5.1.7. ([a9db52c](https://github.com/slsfi/digital-edition-frontend-ng/commit/a9db52c3fe558399d61de9cde145118fc2d32f4d))
- Deps (dev): update `@types/node` to 20.17.24. ([afc67aa](https://github.com/slsfi/digital-edition-frontend-ng/commit/afc67aa75250323c3a3355ca2f49cef421fe05b0))
- Deps (dev): update `jasmine-core` to 5.6.0. ([7701f8a](https://github.com/slsfi/digital-edition-frontend-ng/commit/7701f8a2d14e940dc9b1f45d3bad969378b237ea))
- Deps (dev): update `ng-extract-i18n-merge` to 2.14.3. ([d144455](https://github.com/slsfi/digital-edition-frontend-ng/commit/d1444558eaaf7bfd425e6a007f9a4f6cf74f3e83))
- Deps (dev): update `typescript` to 5.8.2. ([4c44ed8](https://github.com/slsfi/digital-edition-frontend-ng/commit/4c44ed813347a88619d7a6f2138d5611a7d6824a))



## [1.5.6-production.1] – 2025-02-03

### Changed

- Merge release [`v1.5.6`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.5.6) from upstream, original repository into `production` branch. ([8b69e2b](https://github.com/slsfi/vonwright-frontend/commit/8b69e2be2abadcf456064306447d2393c98e39ee))



## [1.5.6] – 2025-02-03

### Changed

- Replace `copyfiles` package with a custom script to copy `proxy-server.js` to `dist/app` after the Angular build. ([8b5048e](https://github.com/slsfi/digital-edition-frontend-ng/commit/8b5048ec1b4bdccb7563e02acdb17c9a7f7b59b3))
- Deps: update `@angular/core` to 19.1.4 and `@angular/cli` to 19.1.5. ([517274e](https://github.com/slsfi/digital-edition-frontend-ng/commit/517274eed889886c925ebbd531c0f3dc2197ab7b))
- Deps: update `marked` to 15.0.6. ([01ec3f0](https://github.com/slsfi/digital-edition-frontend-ng/commit/01ec3f0a925d273150316f713629726b4c34f315))
- Deps (dev): update `@types/node` to 20.17.16. ([8e773f7](https://github.com/slsfi/digital-edition-frontend-ng/commit/8e773f7bcb3cbf9f9d601a2166b7cb3ea782fdba))
- Deps (dev): update `ng-extract-i18n-merge` to 2.14.1. ([8968b72](https://github.com/slsfi/digital-edition-frontend-ng/commit/8968b7237d59eacc9aff2bff6a4fcf60e2d9cdd3))
- Deps (dev): update `typescript` to 5.7.3. ([c701917](https://github.com/slsfi/digital-edition-frontend-ng/commit/c7019176b057ea607d7bc18448b7af92b0441515))



## [1.5.5-production.1] – 2024-12-30

### Changed

- Merge release [`v1.5.5`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.5.5) from upstream, original repository into `production` branch. ([816a587](https://github.com/slsfi/vonwright-frontend/commit/816a587bc5f28e23c792fd30a9abf31ff9669145))



## [1.5.5] – 2024-12-30

### Changed

- Illustration modal component: remove unused import component. ([3e47941](https://github.com/slsfi/digital-edition-frontend-ng/commit/3e479415a7b1dea9e0c4b3ad4eec2caa136a8078))
- Migrate deprecated Sass `@import` rules and built-in global functions. Some `@import` rules in `global.scss` have not yet been migrated to avoid breaking changes in projects. These rules will be migrated in the next major version. ([2fb5830](https://github.com/slsfi/digital-edition-frontend-ng/commit/2fb583046a69d14fbb9f3c86d601cf88c6f0fb8e))
- Deps: update `@angular/core` to 19.0.5 and `@angular/cli` to 19.0.6. ([2507ab7](https://github.com/slsfi/digital-edition-frontend-ng/commit/2507ab754f951c3e44701c437eca8734c5a01e26))
- Deps: update `express` to 4.21.2 and `path-to-regexp` to 0.1.12. ([3bb136a](https://github.com/slsfi/digital-edition-frontend-ng/commit/3bb136aa88be9c64f78cba84b25b065441f4d7b9))
- Deps: update `marked` to 15.0.4. ([8c79846](https://github.com/slsfi/digital-edition-frontend-ng/commit/8c79846933df2e5793ff810298c4e18666905a27))
- Deps (dev): update `@types/jasmine` to 5.1.5. ([546201a](https://github.com/slsfi/digital-edition-frontend-ng/commit/546201a6168ec678893127abc663b3620cbe8e51))
- Deps (dev): update `@types/node` to 20.17.10. ([8b9f4bf](https://github.com/slsfi/digital-edition-frontend-ng/commit/8b9f4bf7963c8172ebe40fbe92d6be9523cc0610))
- Deps (dev): update `jasmine-core` to 5.5.0. ([79e21a6](https://github.com/slsfi/digital-edition-frontend-ng/commit/79e21a6b201861a99e7d4cb0329caf3fede00204))
- Deps (dev): update `ng-extract-i18n-merge` to 2.13.1. ([14c38a7](https://github.com/slsfi/digital-edition-frontend-ng/commit/14c38a7f8c7cd41e724ffbf0b4d9a089db43f7b6))
- Deps (dev): update `typescript` to 5.6.3. ([633c344](https://github.com/slsfi/digital-edition-frontend-ng/commit/633c344f921d7a53c6fe456e533984a9542dea75))
- Deps (transitive): update `nanoid` to 3.3.8. ([cd6287e](https://github.com/slsfi/digital-edition-frontend-ng/commit/cd6287e52b13958e9dde1daa3d462f7e872df378))
- Deps (transitive): update multiple by recreating `package-lock.json`. ([bac3a84](https://github.com/slsfi/digital-edition-frontend-ng/commit/bac3a84b5827b4dbe0983d5b545cfd14880a71bd))



## [1.5.4-production.1] – 2024-12-02

### Changed

- Merge release [`v1.5.4`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.5.4) from upstream, original repository into `production` branch. ([81b4b5d](https://github.com/slsfi/vonwright-frontend/commit/81b4b5d82a341e810a1d2df02d6f6b843c29d738))



## [1.5.4] – 2024-11-11

### Changed

- Deps: update `@angular` to 18.2.11. ([7d3b184](https://github.com/slsfi/digital-edition-frontend-ng/commit/7d3b1844ad671edd5bc61d6d9fd2cd1bb483909f))
- Deps: update `express` to 4.21.1. ([c02930e](https://github.com/slsfi/digital-edition-frontend-ng/commit/c02930eb4e00e101851aca817c3a10331f1b0b07))
- Deps: update `marked` to 15.0.0. ([2979390](https://github.com/slsfi/digital-edition-frontend-ng/commit/297939095e3471800b3901ee0b79e461cb3bac30))
- Deps: update `tslib` to 2.8.1. ([92f7631](https://github.com/slsfi/digital-edition-frontend-ng/commit/92f76318e7efee24b816deaf8528a97501dfea59))
- Deps: pin `@ionic` to 8.2.2. ([5275d39](https://github.com/slsfi/digital-edition-frontend-ng/commit/5275d397aa62dc4a8a6919846125aa0f2cacdcff))
- Deps (dev): update `@types/node` to 20.17.6. ([2685ec8](https://github.com/slsfi/digital-edition-frontend-ng/commit/2685ec862679bf1915c201f58adef6f6ca6e33c9))
- Deps (dev): update `jasmine-core` to 5.4.0. ([82b4437](https://github.com/slsfi/digital-edition-frontend-ng/commit/82b4437892cd96a89d5ce6ce46dcf7a96c37396f))
- Deps (transitive): update multiple by recreating `package-lock.json`. ([d3557a6](https://github.com/slsfi/digital-edition-frontend-ng/commit/d3557a688de7c8960a232d2c01246767f9e39b30), [bfa02a1](https://github.com/slsfi/digital-edition-frontend-ng/commit/bfa02a1c6af527fd17fbc721c3fdd93bcbee7151))



## [1.5.3-production.1] – 2024-10-08

### Changed

- Merge release [`v1.5.3`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.5.3) from upstream, original repository into `production` branch. ([2017e3d](https://github.com/slsfi/vonwright-frontend/commit/2017e3d30f29cfdd55ee8ee4bd1bbf3f7efb1b7c))



## [1.5.3] – 2024-09-26

### Changed

- Deps: update `@angular` to 18.2.6. ([112623d](https://github.com/slsfi/digital-edition-frontend-ng/commit/112623d7935a45c049871c01a14d69cbda839e51))
- Deps: update `express` to 4.21.0. ([ccbe649](https://github.com/slsfi/digital-edition-frontend-ng/commit/ccbe649304e9d2db74a448e1d13a54cc1be90196))
- Deps: update `marked` to 14.1.2. ([70e6fb7](https://github.com/slsfi/digital-edition-frontend-ng/commit/70e6fb75c5d87d4a4664c16ac4789bb09b18afd1))
- Deps (dev): update `@types/node` to 20.16.9. ([1ec69f7](https://github.com/slsfi/digital-edition-frontend-ng/commit/1ec69f7261474461b673d54fc6ea3f7b7c2f3ae4))
- Deps (dev): update `jasmine-core` to 5.3.0. ([7d72e39](https://github.com/slsfi/digital-edition-frontend-ng/commit/7d72e39287ed5a3af06f87eecf8e76069c49826d))
- Deps (transitive): update `browser-sync` to 3.0.3 and `serve-static` to 1.16.2. ([04a421d](https://github.com/slsfi/digital-edition-frontend-ng/commit/04a421dad2ac9239921712bed85ac988b68f9bf1))



## [1.5.2-production.1] – 2024-08-30

### Changed

- Merge release [`v1.5.2`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.5.2) from upstream, original repository into `production` branch. ([59d3910](https://github.com/slsfi/vonwright-frontend/commit/59d39105b2541d17738d3f5193c57d0d6b686732))

### Removed

- Superfluous styles from `custom.scss`. ([15f2f36](https://github.com/slsfi/vonwright-frontend/commit/15f2f368363bbf4a1411b9c8b0493842b4d7db32))



## [1.5.2] – 2024-08-30

### Fixed

- Named entity modal: prevent text wrapping in labels. ([dd0664a](https://github.com/slsfi/digital-edition-frontend-ng/commit/dd0664a6f61ba0328e587c1e7a0ebf29e01df957))

### Changed

- Dependabot configuration: allow security updates of `@angular` packages. ([066d45e](https://github.com/slsfi/digital-edition-frontend-ng/commit/066d45e931ec96db562d7a26de31451c4e4fe7f0))
- Deps: update `@angular` to 18.2.2. ([2ff2b72](https://github.com/slsfi/digital-edition-frontend-ng/commit/2ff2b72ab4a3d50750d1396f71bb8713d1652d0e))
- Deps (transitive): update `micromatch` to 4.0.8. ([a74b1d7](https://github.com/slsfi/digital-edition-frontend-ng/commit/a74b1d793c8d0e571d3b74669416ddec4c6d06d4))



## [1.5.1] – 2024-08-28

### Fixed

- Generate static collection menus prebuild script: skip collections that are not included according to the config. ([6a5a339](https://github.com/slsfi/digital-edition-frontend-ng/commit/6a5a339c01beae2ea5155a099c9910f978636b0e))
- Generate sitemap prebuild script: skip collections that are not included according to the config. ([b5b84a2](https://github.com/slsfi/digital-edition-frontend-ng/commit/b5b84a2b07f3cd801fbc8112fa0d80b7eb557dc8))
- Home page: start-aligned instead of left-aligned text. ([f714e09](https://github.com/slsfi/digital-edition-frontend-ng/commit/f714e09589fa9336e3296aa34772889e13bdada6))



## [1.5.0] – 2024-08-28

### Added

- PDF viewer on ebooks page: PDF title to secondary toolbar. ([4351a3f](https://github.com/slsfi/digital-edition-frontend-ng/commit/4351a3f177abb0f6626845722b2d61ba4899fa60))
- PDF viewer on ebooks page: message and download link to PDF as fallback if the user’s browser doesn’t support viewing embedded PDFs. ([7aa557c](https://github.com/slsfi/digital-edition-frontend-ng/commit/7aa557ccf9fc4f2f889ce6f1c5b06b1ba5482800))
- PDF viewer on ebooks page: support navigating to specific page in PDF. Fixes incorrect translations for the component. ([8250ca9](https://github.com/slsfi/digital-edition-frontend-ng/commit/8250ca9db471110ed0c3098fc0bebf0dc77530d4))
- PDF viewer on ebooks page: support search term highlighting in PDF (dependent on browser support, which currently includes only Firefox). ([118e7b0](https://github.com/slsfi/digital-edition-frontend-ng/commit/118e7b059f7c19c0d90bfd7eff218a2019d0a6fe))
- Assets: the SLS logo in various sizes as PNG images. ([33fe8b4](https://github.com/slsfi/digital-edition-frontend-ng/commit/33fe8b42541517483bedf4a4f455891bbdc6185a))
- Elasticsearch page: filter labels for regions and reference numbers. ([6e52f09](https://github.com/slsfi/digital-edition-frontend-ng/commit/6e52f09268abee44cf2b8f6e9b6ff406a5d2baae))
- Elasticsearch page: support PDF type search results for PDFs ingested in Elasticsearch as one page in plain text format per document. For links from the search results to correctly map to PDFs on the ebook pages, you need to enter the PDFs as collections in the database, and add a `collectionId` property to each ebook object in the ebooks array in the config. ([c3d8695](https://github.com/slsfi/digital-edition-frontend-ng/commit/c3d86952a4b59bd07f6196d686ae852faf3384b6))

### Changed

- `backendBaseURL` in config set to `https://api.sls.fi/digitaledition` by default. ([7cea657](https://github.com/slsfi/digital-edition-frontend-ng/commit/7cea657bdb2f14f7b6664bb336a40f5078042a38))
- Home page: reduce landscape banner image height to 40% on viewport widths less than 1100px. ([e6cbab6](https://github.com/slsfi/digital-edition-frontend-ng/commit/e6cbab65e66dd7daaaf3077360c1f3e71d30102e))
- Content grid: fetch collection cover image data only for collections included in the config. ([f2028fa](https://github.com/slsfi/digital-edition-frontend-ng/commit/f2028fa772314e8fd3d55ba2296fe92cfc0fcdef))
- Elasticsearch page: rename Elastic hit path and queryparams pipes. ([c9d9606](https://github.com/slsfi/digital-edition-frontend-ng/commit/c9d9606bdf53219311bbcdf192e5d5e18b1233c9))
- Rename trust HTML pipe file. ([bb2ab6c](https://github.com/slsfi/digital-edition-frontend-ng/commit/bb2ab6cbef633685012dd62f11db8dc53fd382e7))
- Update `nginx` to 1.26.2. ([58d5bf2](https://github.com/slsfi/digital-edition-frontend-ng/commit/58d5bf2b909620547182630814b8366aaf720d90))
- Deps: update `@angular` to 18.2.1. ([d1508ea](https://github.com/slsfi/digital-edition-frontend-ng/commit/d1508ea155b681fb8c3910b79d5d817d297b17ca))
- Deps: update `marked` to 14.1.0. ([210b9a7](https://github.com/slsfi/digital-edition-frontend-ng/commit/210b9a7615f794be2da73fdd0e1f4b083f657f28))
- Deps: update `tslib` to 2.7.0. ([cc67715](https://github.com/slsfi/digital-edition-frontend-ng/commit/cc6771522669bb00759be59f5df7d40426458f8f))
- Deps (dev): update `@types/node` to 20.16.2. ([ce75cd8](https://github.com/slsfi/digital-edition-frontend-ng/commit/ce75cd8d3fde1f8a9d478fe984ff866a18b3fa59))

### Fixed

- Media collections: reduce filter select widths to prevent clear button from wrapping to a new line when all three filter categories are available. ([a33b48a](https://github.com/slsfi/digital-edition-frontend-ng/commit/a33b48a0565114c75cfd7c65fd3723d48d59617b))
- Document title set correctly when going back to previous collection pages in nav stack. ([36d4839](https://github.com/slsfi/digital-edition-frontend-ng/commit/36d4839eaac13c805f15a1036d72af43202629fd))
- Home page: sticky footer. ([bab6d0d](https://github.com/slsfi/digital-edition-frontend-ng/commit/bab6d0d07c73bb2bad07f14d017e2b9cdc7b1a93))

### Removed

- `index.html`: deprecated and outdated meta tags. ([2bf9c2e](https://github.com/slsfi/digital-edition-frontend-ng/commit/2bf9c2ee1061eda3c8be9d285d9c216a7a26ba49))
- `compose.yml`: testa-vonwright.sls.fi from extra hosts. ([5bb6ff8](https://github.com/slsfi/digital-edition-frontend-ng/commit/5bb6ff836fc58fe1aa5545226e1816b44ebe88e8))



## [1.4.4-production.1] – 2024-08-12

### Changed

- Merge release [`v1.4.4`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.4.4) from upstream, original repository into `production` branch. ([9716ed1](https://github.com/slsfi/vonwright-frontend/commit/9716ed10c2a5b03944dd35473e73d77fd35aabcd))

### Fixed

- Home page banner min-height on small screens. ([8e7b360](https://github.com/slsfi/vonwright-frontend/commit/8e7b360835da0b2d9b8e3c3dd2d44a20cb64f04f))



## [1.4.4] – 2024-08-08

### Added

- Configuration file for Dependabot version updates of packages. ([741796c](https://github.com/slsfi/digital-edition-frontend-ng/commit/741796c70b4a7b04df8330fbe6e40114bbdc8453), [7f08e0b](https://github.com/slsfi/digital-edition-frontend-ng/commit/7f08e0b1036231d854dc5e687b66e25285d4cef1))

### Changed

- Docs: mention current Node version of app in README. ([a7f854d](https://github.com/slsfi/digital-edition-frontend-ng/commit/a7f854d0fb09fdea946023ad567b7303cd46ab86))
- Deps: update `@angular` to 18.1.4. ([f6e829a](https://github.com/slsfi/digital-edition-frontend-ng/commit/f6e829a5116048f7c72de1307eafe6583ce209b4))
- Deps: update `marked` to 14.0.0. ([d73fa2c](https://github.com/slsfi/digital-edition-frontend-ng/commit/d73fa2c6f2e3cf716c6c62c5834e860bf63c9a9f), [aa72d73](https://github.com/slsfi/digital-edition-frontend-ng/commit/aa72d73dffb22f1926b771d071e64a0a7f0e9151))
- Deps: update `zone.js` to 0.14.10. ([26ce24e](https://github.com/slsfi/digital-edition-frontend-ng/commit/26ce24e0b83cf3273fc0fee17195623cae71c699))
- Deps (dev): update `@types/node` to 20.14.14. ([bb6b347](https://github.com/slsfi/digital-edition-frontend-ng/commit/bb6b3476e05c4a8760c36d1eebdfc20fefa0f380))
- Deps (dev): update `karma` to 6.4.4. ([7d7008f](https://github.com/slsfi/digital-edition-frontend-ng/commit/7d7008fbec1fa7cbc976af787760e918674aa87b))
- Deps (dev): update `typescript` to 5.5.4. ([53679f7](https://github.com/slsfi/digital-edition-frontend-ng/commit/53679f7ea87cc09a58129d0ec4c70c46d5ea1e24))

### Fixed

- Match type when comparing collection IDs in text-changer component (i.e. allow `collectionId` to be either string or number in table of content JSON-files). ([8f3142d](https://github.com/slsfi/digital-edition-frontend-ng/commit/8f3142d9252e2014c3550223f62bf9676cfc8d5c))
- Add missing `ngFor` import to `pdf-viewer.component`. ([b751172](https://github.com/slsfi/digital-edition-frontend-ng/commit/b75117289732e5f4b00b4ac4d885b3f420498183))
- Filter type headings should not be visible in index filter modal when no filter options available. ([ff975df](https://github.com/slsfi/digital-edition-frontend-ng/commit/ff975dfacc50f3f71c2295b7553fdbcfa9f05b3e))
- Home page banner image `min-height` set to `200px` in landscape image mode. This fixes an issue where the banner image height is too small on mobile phones in landscape orientation. You should adjust the `min-height` for the banner image in your project in `custom.scss` if necessary. You can use the selector `page-home div.banner.banner`. ([d5b717d](https://github.com/slsfi/digital-edition-frontend-ng/commit/d5b717d22d0a2e57325f8090b10006248627965b))



## [1.4.3-production.1] – 2024-08-02

### Changed

- Update port mapping to free port on server. ([a06d054](https://github.com/slsfi/vonwright-frontend/commit/a06d05419419c792a023866e67a577e8c65ea4f1))
- Merge release [`v1.4.3`](https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/1.4.3) from upstream, original repository into `production` branch. ([c3678c8](https://github.com/slsfi/vonwright-frontend/commit/c3678c80910c07475bae0d3cfa6e1602adcaaca3))



## [1.4.3] – 2024-07-22

### Changed

- Legacy key-value format for `NODE_ENV` in `Dockerfile`. ([385b67e](https://github.com/slsfi/digital-edition-frontend-ng/commit/385b67e3d0303b84dabe41185c5299ca19da4191))
- Docs: refactor code snippets in the development notes and add note about NgModules. ([c3552a9](https://github.com/slsfi/digital-edition-frontend-ng/commit/c3552a9aa05dea9a2c56bc8da9cdc94b00f6589e))
- Deps: update `@angular` to 18.1.1. ([9af16d9](https://github.com/slsfi/digital-edition-frontend-ng/commit/9af16d9e62e3785117e4179e8187a0de52a92182))
- Deps: update `marked` to 13.0.2. ([6471779](https://github.com/slsfi/digital-edition-frontend-ng/commit/647177992e61b752eed1a1d460c7ce0dba5bf9fe))
- Deps: update `zone.js` to 0.14.8 (includes SSR memory leakage fix). ([9eced7c](https://github.com/slsfi/digital-edition-frontend-ng/commit/9eced7caa4fb9bdbff0cc230e37678a72e7006f4))
- Deps (dev): update `@types/node` to 20.14.11. ([0afdcc2](https://github.com/slsfi/digital-edition-frontend-ng/commit/0afdcc22e0346b2877021aecae14774aca1aac0b))
- Deps (dev): update `jasmine-core` to 5.2.0. ([b107f9e](https://github.com/slsfi/digital-edition-frontend-ng/commit/b107f9e7c26205f42eb1171a9ef60686b0dc4200))
- Deps (dev): update `typescript` to 5.5.3. ([5897905](https://github.com/slsfi/digital-edition-frontend-ng/commit/589790558aa92b58b7bc3550416e0eafb0a70076))

### Fixed

- Incorrect CSS selector for references after comments. ([898a2b7](https://github.com/slsfi/digital-edition-frontend-ng/commit/898a2b7bcbe27c13a31800ff8cbb789c29ecb6d7))



## [1.4.2-production.1] – 2024-07-08

### Changed

- Set up project files, config, custom CSS and translations for <https://vonwright.sls.fi/> production site. ([11062e1](https://github.com/slsfi/vonwright-frontend/commit/11062e11ddce271630947838ad01046d05733109))



## [1.4.2] – 2024-07-02

### Changed

- Deps: update `@angular` to 18.0.5. ([f8129f1](https://github.com/slsfi/digital-edition-frontend-ng/commit/f8129f187c5ce3679fce24a69939bd25980bf341))
- Deps: update `marked` to 13.0.1. ([f871a15](https://github.com/slsfi/digital-edition-frontend-ng/commit/f871a15523384f4709587c0e5fd436ca4d3fbd21))
- Deps (dev): update `@types/node` to 20.14.9. ([154f481](https://github.com/slsfi/digital-edition-frontend-ng/commit/154f4814570ba6252345b2c4d2de3d0bf429f4f8))
- Deps (dev): update `ws`, `engine.io-client`, `engine.io` and `socket.io-adapter`. ([09a926e](https://github.com/slsfi/digital-edition-frontend-ng/commit/09a926ed6796e6f60f2763f258794d454f44b88e))



## [1.4.1] – 2024-06-17

### Changed

- Deps: update `@angular` to 18.0.3. ([a18049e](https://github.com/slsfi/digital-edition-frontend-ng/commit/a18049ec7cd2e8adca45770319305d116af3d193))

### Fixed

- Active media collection filters do not clear properly when deselecting all filter options for a filter group. ([a708a0d](https://github.com/slsfi/digital-edition-frontend-ng/commit/a708a0d937058af9278105a3709a6e984061ff84))

### Removed

- Superfluous addition of `Title` service to providers in `AppModule`. ([06c141a](https://github.com/slsfi/digital-edition-frontend-ng/commit/06c141af3b24097f0e729a8be5f547f289dd0519))



## [1.4.0] – 2024-06-14

### Added

- Support for showing a ”facsimile-only icon” next to items in the collection side menu that have the `facsimileOnly` property set to `true` in the collection table of contents file. ([fc7e0c6](https://github.com/slsfi/digital-edition-frontend-ng/commit/fc7e0c6818a2545dfa2914f9418a5ba274fc69f5))

### Changed

- Change search method on the (named entity) index page from fuzzy to substring search when the provider is ElasticSearch. ([ce30c3e](https://github.com/slsfi/digital-edition-frontend-ng/commit/ce30c3e42dac5b46edd5b0c9f82f6f894f5f91e8))
- Unwrap lone grouped collections in the main side menu: if a collection group contains just one collection, the group menu item will not be collapsible/expandable, instead the menu item will link directly into the collection. The menu item title will still be the title of the collection group (defined in translation xliff-files). ([ff7ac04](https://github.com/slsfi/digital-edition-frontend-ng/commit/ff7ac04bb3e5bd26648dfce9c2d1361b4ae83701))
- Deps: update `@angular` to 17.3.11. ([dd7cbc5](https://github.com/slsfi/digital-edition-frontend-ng/commit/dd7cbc5cb295bce053c782d8503bf5d75f44ce44))
- Deps: update `@ionic` to 8.2.2. ([746218a](https://github.com/slsfi/digital-edition-frontend-ng/commit/746218a82d0fd39e2ece3e21a1e5c2a77070c925))
- Deps: update `marked` to 13.0.0. ([85699b3](https://github.com/slsfi/digital-edition-frontend-ng/commit/85699b37ac585955a28caf465ecbd41388fbd31d))
- Deps: update `tslib` to 2.6.3. ([0065912](https://github.com/slsfi/digital-edition-frontend-ng/commit/0065912532533b05286971f385f8f817c384e7a0))
- Deps: update `zone.js` to 0.14.7. ([1061fd3](https://github.com/slsfi/digital-edition-frontend-ng/commit/1061fd3f713c1b3b7bc8fff0c31ce595227e1560))
- Deps (dev): update `@types/node` to 20.14.2. ([a2b72de](https://github.com/slsfi/digital-edition-frontend-ng/commit/a2b72deab51b3e54a616a0bbbfa9fa2ecc6be09c))
- Deps (dev): update `braces` to 3.0.3. ([6a559f3](https://github.com/slsfi/digital-edition-frontend-ng/commit/6a559f3a3a5fc5e9d8708399850a14645a66c3f7))
- Deps (dev): update `ng-extract-i18n-merge` to 2.12.0. ([62aa573](https://github.com/slsfi/digital-edition-frontend-ng/commit/62aa5731705c5355fdd8870f90038e9a18ff35f2))
- Update transitive dependencies by recreating `package-lock.json`. ([2f6f6d6](https://github.com/slsfi/digital-edition-frontend-ng/commit/2f6f6d6dda8b93b00599b7631cae734eb4b63ee1))
- Update `nginx` to 1.26.1. ([3fe3dd9](https://github.com/slsfi/digital-edition-frontend-ng/commit/3fe3dd9df4e230fe5fc5fd901b4e37812b64f038))



## [1.3.4] – 2024-05-07

### Changed

- Run app as non-root user to increase security. ([578937c](https://github.com/slsfi/digital-edition-frontend-ng/commit/578937ce7040914221d8bfd8893ea5cb620e32e7))
- Deps: update `@angular` to 17.3.7. ([547c4e8](https://github.com/slsfi/digital-edition-frontend-ng/commit/547c4e8a55c2cc1952f6fd780645a39125e683af))
- Deps: update `@ionic` to 8.1.0. ([8bde0a4](https://github.com/slsfi/digital-edition-frontend-ng/commit/8bde0a4d79648a22cb021d7ed8d51a8a41ed6641))
- Deps: update `ionicons` to 7.4.0. ([1a4bb08](https://github.com/slsfi/digital-edition-frontend-ng/commit/1a4bb08a4ef936c6450a97db513dc629dbb7b80d))
- Deps: update `marked` to 12.0.2. ([db5dc72](https://github.com/slsfi/digital-edition-frontend-ng/commit/db5dc72e25563d1962e2bf6e52794b3af1ab9f1c))
- Deps: update `zone.js` to 0.14.5. ([412caa0](https://github.com/slsfi/digital-edition-frontend-ng/commit/412caa0a77abbbbb63b33363a43c8cacdeba9912))
- Deps: update `@types/node` to 20.12.10. ([524024e](https://github.com/slsfi/digital-edition-frontend-ng/commit/524024e1c3848e76a81da157d5f4a512aae93f3b), [0508562](https://github.com/slsfi/digital-edition-frontend-ng/commit/0508562d47188e0d77115323d9c1bb7c926298b3))
- Deps: update `typescript` to 5.4.5. ([4a8c95f](https://github.com/slsfi/digital-edition-frontend-ng/commit/4a8c95fd55f8ca549e1a13096052daf9d57d6caf))
- Update `nginx` to 1.26.0. ([4e3bdfa](https://github.com/slsfi/digital-edition-frontend-ng/commit/4e3bdfabaee74d63bcde720d60f823e9d8f1000f))



## [1.3.3] – 2024-04-04

### Added

- Docs: notes on how to run nginx in front of Node.js app locally. ([caf8d1e](https://github.com/slsfi/digital-edition-frontend-ng/commit/caf8d1eab58b3976d1f3941422ea7d707adc3b3d))

### Changed

- Replace deprecated `browserTarget` with `buildTarget` in `extract-i18n` options in `angular.json`. ([96c94fe](https://github.com/slsfi/digital-edition-frontend-ng/commit/96c94fe8aa278db0943d8e67fe907db83429f810))
- Ensure build uses latest version of Node.js Docker-image. Remove unnecessary quotes around strings in GitHub Actions YAML build file. ([971e06e](https://github.com/slsfi/digital-edition-frontend-ng/commit/971e06e7f63a49cc86b75f81eb4afe5a8d07650a))
- Docs: restructure notes on running app locally. ([a41dc7d](https://github.com/slsfi/digital-edition-frontend-ng/commit/a41dc7dbc79bb86915b6b5d14122fdd7b43d59bf))
- Update `nginx` to 1.25.4. ([2ce5529](https://github.com/slsfi/digital-edition-frontend-ng/commit/2ce55297e8b100fed7d86735f0529a49d4265377))
- Deps: update `@angular` to 17.3.3. ([e531f86](https://github.com/slsfi/digital-edition-frontend-ng/commit/e531f86ad64103c4e6e5c7502b48613a6bb9c994), [0873abb](https://github.com/slsfi/digital-edition-frontend-ng/commit/0873abbf59e55ae81b66e2cc0a0b31cfcd97a234))
- Deps: update `@ionic` to 7.8.3. ([29bd2ae](https://github.com/slsfi/digital-edition-frontend-ng/commit/29bd2aee08a50bd8b1e583a04fbf8556fe50f49d), [aa69990](https://github.com/slsfi/digital-edition-frontend-ng/commit/aa69990b39dcafa527314a3ba07fff330897a184))
- Deps: update `express` to 4.19.2. ([a4443eb](https://github.com/slsfi/digital-edition-frontend-ng/commit/a4443eb821bb2889ba82f31b0884ffd9b2d29e46))
- Deps: update `ionicons` to 7.3.1. ([9d0bc07](https://github.com/slsfi/digital-edition-frontend-ng/commit/9d0bc0723c6bdea0be60fe424a37cb1071855450))
- Deps: update `marked` to 12.0.1. ([2978215](https://github.com/slsfi/digital-edition-frontend-ng/commit/2978215d540529034f4edd6dcede40674041fdce))
- Deps: update `@types/node` to 20.12.4. ([5987f3a](https://github.com/slsfi/digital-edition-frontend-ng/commit/5987f3a78ce7bdf2634fb136c511d771d7d3bcd8), [11f0385](https://github.com/slsfi/digital-edition-frontend-ng/commit/11f0385db2f690c10d6cb90413dd62311b48dd07))
- Deps: update `ng-extract-i18n-merge` to 2.11.2. ([bd55fd0](https://github.com/slsfi/digital-edition-frontend-ng/commit/bd55fd08449ddc5b852ebf7a3e47c943ed40be29), [68d72fe](https://github.com/slsfi/digital-edition-frontend-ng/commit/68d72fe60cdfd0966aab19d28996047e140d3916))
- Deps: update `typescript` to 5.4.3. ([fd5d49f](https://github.com/slsfi/digital-edition-frontend-ng/commit/fd5d49f9a8b3e32494aa949ebb475688946a422e))
- Deps: update `es5-ext` to 0.10.64 ([e06c6d4](https://github.com/slsfi/digital-edition-frontend-ng/commit/e06c6d4dc3f835ef7d87add1a95288aca7cc97b6))
- Deps: update `follow-redirects` to 1.15.6. ([82d4839](https://github.com/slsfi/digital-edition-frontend-ng/commit/82d4839f395b4d09aeaaa06ce2b787ffcb0472ff))

### Fixed

- Link-elements added to the DOM using a custom renderer in the document head service are cleaned up when the service is destroyed. This fixes a potential memory leak in the SSR-app. ([736195e](https://github.com/slsfi/digital-edition-frontend-ng/commit/736195e4e6097c24a6452ad5294ad29ea6e90293))
- Return values of the RxJS `catchError` function. ([fb862c2](https://github.com/slsfi/digital-edition-frontend-ng/commit/fb862c2e801a9f232d3fc92d704e9bebc5bd632b))
- Ensure cleanup of event listeners in the draggable-image directive. ([0b2f871](https://github.com/slsfi/digital-edition-frontend-ng/commit/0b2f871a737ec2daec91a08e3021289782f9dd41))



## [1.3.2] – 2024-02-29

### Changed

- Button labels in the secondary toolbar are hidden when the viewport is less than or equal to 960px wide, the same as for the labels in the top menu. ([79973f5](https://github.com/slsfi/digital-edition-frontend-ng/commit/79973f5f28a7c99a75b78cb208488e47ef89c092))
- Set `fetchpriority` property to `high` on image element of home page banner image. ([942ec0d](https://github.com/slsfi/digital-edition-frontend-ng/commit/942ec0dbb20f2cc4bc81a473a35cea2e4aaa627e))
- Deps: update `@angular` to 17.2.3. ([c9c28e9](https://github.com/slsfi/digital-edition-frontend-ng/commit/c9c28e96a061e8ae215daf189b9c0db5d3ea40b9), [7d76625](https://github.com/slsfi/digital-edition-frontend-ng/commit/7d76625d925f31c37223d37c5fb79852e2f4bb40))
- Deps: update `@ionic` to 7.7.3. ([434306c](https://github.com/slsfi/digital-edition-frontend-ng/commit/434306c51a24ed1ea4fa5ab76a1ab2b58d989541))
- Deps: update `express` to 4.18.3. ([19cd3a5](https://github.com/slsfi/digital-edition-frontend-ng/commit/19cd3a598e4b6a781675df9dc59b45f1c26ecbe3))
- Deps: update `@types/node` to 20.11.23. ([1460e29](https://github.com/slsfi/digital-edition-frontend-ng/commit/1460e29ade3a53d6cb4c5c88be65f22223e73154), [5a0198a](https://github.com/slsfi/digital-edition-frontend-ng/commit/5a0198a89bec8c680610cf992104e2f195dc55fd))
- Deps: update `karma` to 6.4.3. ([4e66d5d](https://github.com/slsfi/digital-edition-frontend-ng/commit/4e66d5ddb3cbd6d693d4657ca11f7b6694707662))

### Fixed

- Missing collection menu when navigating backward using browser history if collection changes. ([11687bb](https://github.com/slsfi/digital-edition-frontend-ng/commit/11687bbf6d4859685550b75de7df3857fab963c1))



## [1.3.1] – 2024-02-19

### Fixes

- Memory leak related to BehaviorSubject-subscription in the download-texts modal. Also, as a precation, unsubscribe from all route subscriptions on component destruction. ([b32dfe4](https://github.com/slsfi/digital-edition-frontend-ng/commit/b32dfe4e74393ecb64aad4f83d415fa60f2f37bb))



## [1.3.0] – 2024-02-16

### Added

- Config options to enable server-side rendering of the collection side menu and prebuild static versions of the menu: `config.app.ssr.collectionSideMenu` and `config.app.prebuild.staticCollectionMenus`. Both options are booleans. `config.app.ssr.collectionSideMenu` defaults to `false`, which means that rendering of the dynamic collection side menu is not performed on the server, but deferred to the browser. This increases performance on the server for projects that have very large collections (hundreds of texts/collection). `config.app.prebuild.staticCollectionMenus` defaults to `true`, which means that static HTML versions of each collection menu, in each project language, are generated when the Docker image of the app is built. The static collection menus are included in the server-side rendering of collection pages, and then replaced with the dynamic collection menus in the browser. This improves SEO of collection pages when server-side rendering of collection menus is disabled, without degrading the user experience. Setting both new options to `false` puts the least load on the server, but makes the web app less crawlable by robots. **Notice** that the static menus are generated during *build-time* – if the collection table of contents are updated in the backend, a new build has to be created for the changes to be reflected in the static menus. ([a25be18](https://github.com/slsfi/digital-edition-frontend-ng/commit/a25be1899f2e35e3cb8dec398907738bc573427b), [78108e3](https://github.com/slsfi/digital-edition-frontend-ng/commit/78108e32352caed9d111d11d7fefb9f5c8f8ef32), [2ec89c3](https://github.com/slsfi/digital-edition-frontend-ng/commit/2ec89c39b0fdd86447ce53a49b041fcdd41be2c4), [5848028](https://github.com/slsfi/digital-edition-frontend-ng/commit/5848028bc11c3ed0470c3d2735b9038f4c85bbde))
- Config option to control the generation of a sitemap file in a prebuild step: `config.app.prebuild.sitemap`. Defaults to `true`. ([02d8b65](https://github.com/slsfi/digital-edition-frontend-ng/commit/02d8b6558ce5e80e7c56f896a24bf536d5001c61))
- Config option to define the intrinsic dimensions of the default banner image on the home page: `config.page.home.bannerImage.intrinsicSize`. The option defaults to `null`, meaning that the `height` and `width` attributes are not set on the image. The option takes an object with `height` and `width` keys and their respective values as numbers (the implicit unit is pixels). Setting the intrinsic dimensions of the image file (defined by the `config.page.home.bannerImage.URL` option) is recommended since the browser can then calculate the aspect ratio of the image, which improves initial page rendering. ([4495d91](https://github.com/slsfi/digital-edition-frontend-ng/commit/4495d915fd9899a28745d7f2de9cd61482e4bf21))
- Config option to define alternate image sources for the banner image on the home page: `config.page.home.bannerImage.alternateSources`. The option defaults to an empty array, which means that the banner image is rendered like before using the image URL provided in `config.page.home.bannerImage.URL`. The new `alternateSources` option takes an array of objects. If the array is non-empty, the banner image will be created as a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture) element with each of the objects in the array specifying a [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source) HTML element. The object can contain key-value pairs where the keys are the allowed attributes of the `<source>` element (`media`, `srcset`, `sizes`, `type`, `height`, `width`) and the values are strings or numbers defining the values of the corresponding attributes. For examples, see the forthcoming documentation. Using the `alternateSources` option makes it possible to define responsive images for the banner image (serve different image files based on screen resolution) and serve modern image formats like AVIF for reduced bandwidth. The default image defined by the `URL` option is still needed – it is used as the fallback image defined by the `<img>` element in the `<picture>` element. ([49708b7](https://github.com/slsfi/digital-edition-frontend-ng/commit/49708b7a82290df89df6e8f22ccc4ec780d6fc2d))
- The current text title in the text-changer component is appended with the value of the `text_two` property of the TOC item if the property exists. The previous/next text buttons have been changed into links and are thus crawlable. ([5848028](https://github.com/slsfi/digital-edition-frontend-ng/commit/5848028bc11c3ed0470c3d2735b9038f4c85bbde))
- `Vary: User-Agent` HTTP response header to server-side rendered content. This enables more efficient caching and improves SEO by telling browsers etc. that the content varies by user agent (mobile vs desktop). ([1160490](https://github.com/slsfi/digital-edition-frontend-ng/commit/116049015209c7f0e8a124b90c513f1b1194d49a))

### Changed

- Defer loading of the facsimile component on the collection text page to the browser. This increases server-side rendering performance since the component isn’t rendered on the server. ([69fa89a](https://github.com/slsfi/digital-edition-frontend-ng/commit/69fa89ae585b486594f905e649cb46262e38a330), [5bbdaae](https://github.com/slsfi/digital-edition-frontend-ng/commit/5bbdaae6f93b9e7223ddcb122fe031aa896479b6))
- Defer loading of the illustrations component on the collection text page to the browser. This increases server-side rendering performance since the component isn’t rendered on the server. ([eb60a82](https://github.com/slsfi/digital-edition-frontend-ng/commit/eb60a8292fa912bad9636c980dbafaa75121e081))
- Defer loading of the epub viewer component to the browser, since it’s not SSR-compatible. The epub title is shown as a `<h1>` placeholder in the server response. Also show pdf title as `<h1>` in the pdf viewer component. ([7658b71](https://github.com/slsfi/digital-edition-frontend-ng/commit/7658b71b5eef956c5d012589dbaa08df6820872a))
- Refactor requests for flattened collection table of contents to use function in the collection TOC service. ([a6b643b](https://github.com/slsfi/digital-edition-frontend-ng/commit/a6b643b490eccf9241eb221a7dae5d2c41162711))
- Refactor the download texts modal to get the current text title from the document head service. ([baa0a44](https://github.com/slsfi/digital-edition-frontend-ng/commit/baa0a4437c7bfe0d1e14c04c896d52180f6f38ac))
- Update the development notes with brief descriptions of dependencies. ([34a1a7c](https://github.com/slsfi/digital-edition-frontend-ng/commit/34a1a7cbdf9ed04dde97a0dc141b0daf8c8d9273))
- Deps: update `@angular` to 17.2.1. ([e78ed03](https://github.com/slsfi/digital-edition-frontend-ng/commit/e78ed039c3097d6789500324ceb5262399e023c7), [0dffb42](https://github.com/slsfi/digital-edition-frontend-ng/commit/0dffb421f71dd199a8bfd456934168030dbaff5d), [073f167](https://github.com/slsfi/digital-edition-frontend-ng/commit/073f167d93edf3355b80c1ce2db8811e46c3d9b0))
- Deps: update `@ionic` to 7.7.2. ([5b57491](https://github.com/slsfi/digital-edition-frontend-ng/commit/5b5749109f8ae9d7f468ccd8099782b7e336d531), [7bd4e41](https://github.com/slsfi/digital-edition-frontend-ng/commit/7bd4e414cb3ee0fad266fa83c5f72b8329817904), [ad8b502](https://github.com/slsfi/digital-edition-frontend-ng/commit/ad8b502ef6af7b46482da02a7c5188313ad98eb5))
- Deps: update `marked` to 12.0.0. ([17dc71e](https://github.com/slsfi/digital-edition-frontend-ng/commit/17dc71e985203472b58a162ec843e9023b42c778), [dd6548b](https://github.com/slsfi/digital-edition-frontend-ng/commit/dd6548be1fb66f1ace074a1d292bd7f1f1ec7927))
- Deps: update `zone.js` to 0.14.4. ([47d90dd](https://github.com/slsfi/digital-edition-frontend-ng/commit/47d90dddba786fbf00d65deac77ec008862fe072))
- Deps: update `jasmine-core` to 5.1.2. ([3e2402b](https://github.com/slsfi/digital-edition-frontend-ng/commit/3e2402bd5cbbdbc7ec0914c96d3b85cc287ea06d))
- Deps: update `ng-extract-i18n-merge` to 2.10.0. ([0387016](https://github.com/slsfi/digital-edition-frontend-ng/commit/03870166b32684955a908d9d771beefdafa6af43))
- Deps: update `@types/node` to 20.11.19. ([75f2527](https://github.com/slsfi/digital-edition-frontend-ng/commit/75f252755cb0a7028145e9919a80366eec8df7b0), [90bc7f3](https://github.com/slsfi/digital-edition-frontend-ng/commit/90bc7f39c5725f1efe14ee9c5c428aba6f1f04aa), [67e4e80](https://github.com/slsfi/digital-edition-frontend-ng/commit/67e4e801fa6a6997a10e355c511a6f15a6104027))

### Fixed

- Set correct app mode (desktop or mobile) on the server. Prior to this fix the server app would always return the app rendered in desktop mode, regardless of the actual client device. Previously Ionic’s Platform service was used to determine the current device in the browser, but since it’s not SSR-compatible, the user agent string is now used instead. On the server, the user agent is read from the request headers, and in the browser from the `Window.navigator` object. The app mode is now correctly set for most devices and browsers. One notable exception is Safari on iPads with iOS 13+, which are recognized as desktop devices. Using only the user agent string, it is not possible to distinguish Safari on iPads with iOS 13+ from Safari on MacBooks with MacOS. This fix makes the app compatible with Angular hydration, and nullifies the unreleased changes in [a2f3ea2](https://github.com/slsfi/digital-edition-frontend-ng/commit/a2f3ea276497d410d744a3a88486d0fa57188f66). ([7a9efed](https://github.com/slsfi/digital-edition-frontend-ng/commit/7a9efed0680a2718d91055da9b9efe4be438fa99))

### Removed

- Deps: `xliff`. ([7475e83](https://github.com/slsfi/digital-edition-frontend-ng/commit/7475e832b944e6059a4f7b062ca3fe6af98dcd73))



## [1.2.3] – 2024-01-26

### Fixed

- Broken server-side rendering for non-default locales. Before this commit pages in non-default locales that used the `UrlService` were not rendered on the server. This was a side effect of the [`@jsonurl/jsonurl`](https://github.com/jsonurl/jsonurl-js) library used by the service to convert primitive data types and complex data structures like arrays, arrays of objects and objects with nested arrays and objects into URL-safe strings and vice versa. This fix removes the dependency on the external library and replaces its functionality with a custom conversion implementation. The custom implementation is not a full implementation of the [JSON→URL specification](https://github.com/jsonurl/specification/), but produces the same results for the parts that are relevant for this project. The code has been generated by ChatGPT-4 according to the JSON→URL specification, meticulously guided by a human mind. ([e4ff558](https://github.com/slsfi/digital-edition-frontend-ng/commit/e4ff5581b82efa2438a5eb3a03ce787bbfa0473b))



## [1.2.2] – 2024-01-25

### Changed

- Fix indentation in [`nginx.conf`](/nginx.conf). ([779b217](https://github.com/slsfi/digital-edition-frontend-ng/commit/779b21778e35591aa43cdddabf0f9682c9df40e7))
- Use `ARG` instructions in [`Dockerfile`](/Dockerfile) to define variables for setting Angular major version and Node image tag of the base image. This makes updating `Dockerfile` clearer as the Angular major version has to be changed in the file when the Angular major version of the app is updated. ([700b4e5](https://github.com/slsfi/digital-edition-frontend-ng/commit/700b4e53e574e937b36e8bd0b76546c798f7d5ab))
- Refactor functions and services related to markdown content. Remove duplicate code by moving functions for getting markdown content to the markdown service. Add pipe for marking HTML safe (bypassing sanitization) in order to separate the getting and parsing of markdown to HTML from the trusting of the HTML. Rename MarkdownContentService MarkdownService. ([a294791](https://github.com/slsfi/digital-edition-frontend-ng/commit/a294791f2946ec66d5b32557ba2f7d8ae030fe98))
- Replace `bypassSecurityTrustHtml` function calls with `trustHtml` pipe. ([b698c67](https://github.com/slsfi/digital-edition-frontend-ng/commit/b698c677f40dba5d073688e7d30e524e101bc63f))
- Run MathJax only in the browser. ([d92853c](https://github.com/slsfi/digital-edition-frontend-ng/commit/d92853c15435c07d40ed79ea1a2ef9cf9f98eb6e))
- Deps: update Angular to 17.1.1. ([3aba10e](https://github.com/slsfi/digital-edition-frontend-ng/commit/3aba10e41213d7e18a1af120f1ecd63eec2a4fda), [a3783f2](https://github.com/slsfi/digital-edition-frontend-ng/commit/a3783f2d6b4f6f30ef14b6766a22d524b8e60dd8))
- Deps: update Ionic to 7.6.6. ([1baa779](https://github.com/slsfi/digital-edition-frontend-ng/commit/1baa779dd2e4853d78513dffb2de4a19a5be5d44))
- Deps: update htmlparser2 to 9.1.0. ([3a28300](https://github.com/slsfi/digital-edition-frontend-ng/commit/3a28300a9b2594e1b3a8da3a92d1e8cb547292c2))
- Deps: update marked to 11.1.1 and remove @types/marked. Move markdown parsing to function in dedicated markdown service. ([2d214df](https://github.com/slsfi/digital-edition-frontend-ng/commit/2d214df0a76c5fd5d82e760b02ecbf9a9823b141))
- Deps: update zone.js to 0.14.3. ([9a33558](https://github.com/slsfi/digital-edition-frontend-ng/commit/9a335581bd6edaa84437b56b90866c440f9af714))
- Moved @angular/compiler from devDependencies to dependencies (like in fresh Angular 17 apps). ([c8a680d](https://github.com/slsfi/digital-edition-frontend-ng/commit/c8a680da970c5f27f76088186fe9555f0dcf98a5))
- Deps: update typescript to 5.3.3. ([c2ef241](https://github.com/slsfi/digital-edition-frontend-ng/commit/c2ef241c96610f915b201f272de5be07735852d9))
- Deps: update @types/node to 20.11.5. ([ba5a0ea](https://github.com/slsfi/digital-edition-frontend-ng/commit/ba5a0ea2a69721e7ece6d54b3bd803a153247200))
- Deps: update browser-sync to 3.0.2. ([7f65bed](https://github.com/slsfi/digital-edition-frontend-ng/commit/7f65bed1369ca517ce108ee6bf4e3ba7948b4c00))
- Deps: update jasmine-core to 5.1.1 and @types/jasmine to 5.1.4. ([b548e78](https://github.com/slsfi/digital-edition-frontend-ng/commit/b548e789674599298a79076136a5d98d404ed774))

### Removed

- Deps: angular-eslint from devDependencies. ([c719b45](https://github.com/slsfi/digital-edition-frontend-ng/commit/c719b45b41c93379f9819ad7d01e267c572ab52c))
- Deps: jasmine-spec-reporter from devDependencies. ([a9e0702](https://github.com/slsfi/digital-edition-frontend-ng/commit/a9e070215e15adb5f1078b688ab7bd347d316270))
- Deps: karma-coverage-istanbul-reporter from devDependencies. ([f27d677](https://github.com/slsfi/digital-edition-frontend-ng/commit/f27d6770d2623acea2f07067952edec0529976cd))
- Deps: ts-node from devDependencies. ([e55173f](https://github.com/slsfi/digital-edition-frontend-ng/commit/e55173f496db494fcd369b414efa1adf5353beb9))



## [1.2.1] – 2024-01-16

### Added

- Compression of static files. During the build step, static files of type `html`, `xml`, `txt`, `css`, `js`, `svg`, `ico`, `json`, `ttf` and `otf` in `dist/app/browser/` are precompressed using gzip. Files smaller than 1300 B are not compressed. If there is a compressed version of a static file, nginx is configured to serve it instead of the uncompressed file. The necessary directives for compressing dynamically generated HTML on-the-fly have also been added to the nginx configuration ([`nginx.conf`](/nginx.conf)), however, the directives have been commented out because of the increased server CPU load associated with on-the-fly compression. Each project can choose to enable the directives as they see fit. ([667b535](https://github.com/slsfi/digital-edition-frontend-ng/commit/667b535290b161648641d1c15c449bef01a1b9a8))

### Fixed

- Legacy setup code from Angular 15 to 17 migration. Angular 17 introduced several changes to the `app.module.\*`, `main.server.ts`, `main.ts`, `server.ts` and `tsconfig.\*` files. During the original v15 -> v17 update of the app all of these changes were not implemented. This fix attempts to align the app with the setup of a new modules based Angular 17 app that has SSR and i18n enabled. ([2b7c94d](https://github.com/slsfi/digital-edition-frontend-ng/commit/2b7c94d368adc51de871322ea1e4dcb3df74f5fd))



## [1.2.0] – 2024-01-10

### Added

- Config option to specify the dimensions of the site logo in the top menu: `config.component.topMenu.siteLogoDimensions` ([7402e28](https://github.com/slsfi/digital-edition-frontend-ng/commit/7402e280cae7c3f6472f7ca7c2a8e57f0795afa1)). The new config option is an object containing nested objects for specifying the height and width of the logo in both desktop and mobile mode. If the option is omitted, it defaults to an empty object, which corresponds to the old behaviour where the height and width attributes of the HTMLImageElement of the logo are not set. Setting the dimensions reduces layout shifts during page loading. Structure of the `siteLogoDimensions` with example values:

```
siteLogoDimensions: {
  default: {
    height: 56,
    width: 173
  },
  mobile: {
    height: 56,
    width: 56
  }
}
```

- Documentation on updating, building and deployment, as well as development. ([c329aa8](https://github.com/slsfi/digital-edition-frontend-ng/commit/c329aa8c0eaf357d948cb6ca75b9685b2e4f2134))

### Changed

- Default site logo in top menu changed to optimized PNG image file. Added both black and white versions of SLS’s logo to `assets/images/logo/`. ([9df4bef](https://github.com/slsfi/digital-edition-frontend-ng/commit/9df4bef940ddd66c6087daa93bee9fd166b4e731))
- Deps: update Angular dev-kit, CLI and SSR to 17.0.9. ([c67b22e](https://github.com/slsfi/digital-edition-frontend-ng/commit/c67b22e89fd459b850c523d679f1653ea5e2eaeb))
- Deps: update dev-dependency follow-redirects to 1.15.4. ([30355ea](https://github.com/slsfi/digital-edition-frontend-ng/commit/30355ea87e03c68c31df87ed34bb85cadd9e1f35))



## [1.1.1] – 2024-01-09

### Added

- nginx web server to serve static files in front of Node. This improves performance under load since 1) nginx is more performant than Node’s Express-server, 2) nginx’s performance is not impacted by Node being busy with server-side rendering tasks for dynamic content. ([8952fdc](https://github.com/slsfi/digital-edition-frontend-ng/commit/8952fdcdfece942363b37ef7567da7c344541382) by [@rasek-sls](https://github.com/rasek-sls))

### Changed

- Paths to font files in @font-face rules from absolute to relative. ([2dd2bf3](https://github.com/slsfi/digital-edition-frontend-ng/commit/2dd2bf34d76233f5eafc15e607a491a7800e1a38))
- Deps: update Ionic to 7.6.3 and Ionicons to 7.2.2. ([f35d148](https://github.com/slsfi/digital-edition-frontend-ng/commit/f35d14831bec9aa7430c43a4bd7854c3f77871b9))



## [1.1.0] – 2023-12-28

### Added

- Config option to show or hide the toggle for switching between the normalized and non-normalized version of manuscripts: `config.component.manuscripts.showNormalizedToggle`. The new config option defaults to `true`, which corresponds to the old behaviour. ([930eec2](https://github.com/slsfi/digital-edition-frontend-ng/commit/930eec227765d662726e2f9124d9763766fe73e2))
- Config option to add mandatory TEI class names to collection text HTML loaded from the backend: `config.collections.addTEIClassNames`. The new config option defaults to `true`, which corresponds to the old behaviour. If set to `false`, the class attributes of all HTML elements in reading texts, manuscripts and variants fetched from the backend, must contain the value `tei`. In addition, elements in comments must contain the class name `teiComment`, elements in manuscripts the class name `teiManuscript`, and elements in variants `teiVariant`. Otherwise, some inherent functionality and styles won’t work anymore for these texts. Setting the new config option to `false` improves app performance. ([df6554d](https://github.com/slsfi/digital-edition-frontend-ng/commit/df6554d6a7105b64dd109b308dc9c7ed82c274e5), [b8984f8](https://github.com/slsfi/digital-edition-frontend-ng/commit/b8984f8b7abf85f0c05438c4d2232776464538db))
- Config option to fix paths to the `assets/images/` folder in collection texts: `config.collections.replaceImageAssetsPaths`. The new config option defaults to `true`, which corresponds to the old behaviour. When this option is `true`, `src` attribute values starting with `images/` in the HTML of collection texts are replaced with `assets/images/`, which is the correct path to the image assets folder. Setting the new config option to `false` improves app performance. ([1f9d7ed](https://github.com/slsfi/digital-edition-frontend-ng/commit/1f9d7ed89135001dfececdea586f567d5c1388af))

### Changed

- Eagerly load home page banner image in portrait mode. ([5d11e3c](https://github.com/slsfi/digital-edition-frontend-ng/commit/5d11e3cce6b57335e8c6ae8816f5bd38aefa414f))
- Deps: update Angular to 17.0.8. ([e936d0b](https://github.com/slsfi/digital-edition-frontend-ng/commit/e936d0b097877cca2d61ff93ddee53b14583672b))
- Deps: update ng-extract-i18n-merge to 2.9.1. ([98e567b](https://github.com/slsfi/digital-edition-frontend-ng/commit/98e567b691d0e7c2550e2bbe5bc6015859e4798f))

### Fixed

- Show placeholder image for collections in the content grid on the content and home page if unable to retrieve collection cover image URL from the backend. Previously a missing cover image URL disrupted loading of all collections in the grid. ([3f3b256](https://github.com/slsfi/digital-edition-frontend-ng/commit/3f3b256d1926a982ff81fd704f1e36cd445182e4))

### Removed

- Trimming of collection texts fetched from backend. ([990a08c](https://github.com/slsfi/digital-edition-frontend-ng/commit/990a08c54b1207bcd3e290c3307d2d480901b8fe))



## [1.0.3] – 2023-12-14

### Added

- GitHub Actions workflow definition for triggering builds on commit push to `main` branch or new release/tag. ([aa32c39](https://github.com/slsfi/digital-edition-frontend-ng/commit/aa32c3941b335219f5e1d68ebbcb9ba6ece21312), [a5b22e7](https://github.com/slsfi/digital-edition-frontend-ng/commit/a5b22e7ca599b27fcf98e2996a8e40b9de801557), [a7be6c3](https://github.com/slsfi/digital-edition-frontend-ng/commit/a7be6c3b71e059af6192d03303064e6c2d219cf2), [00b19e4](https://github.com/slsfi/digital-edition-frontend-ng/commit/00b19e43a3270d83744f84e700e898df51b81c08) by [@rasek-sls](https://github.com/rasek-sls))

### Changed

- Update base app Docker image repository and tag in `compose.yml`. ([8bdfc5a](https://github.com/slsfi/digital-edition-frontend-ng/commit/8bdfc5a04b5e138ce12fafb69c7e90730dad73f9))
- Update README, CHANGELOG and build workflow code comments. ([35d373d](https://github.com/slsfi/digital-edition-frontend-ng/commit/35d373d67254638574483eae01f7a8a6415bba68))
- Deps: update Angular to 17.0.7. ([90028cf](https://github.com/slsfi/digital-edition-frontend-ng/commit/90028cfae667383603fd8852412ec7448ec6da5a))

### Fixed

- Remove incomplete regex sanitization of script tags in search query results. The regex sanitization is unnecessary because the query results are anyway parsed as HTML, only text nodes are retained and any `<`, `>` characters are converted to their corresponding HTML entities. ([ce54078](https://github.com/slsfi/digital-edition-frontend-ng/commit/ce540787c76c28554b241f140138531cb08ba6d2))



## [1.0.2] – 2023-12-11

### Changed

- Doodle illustrations must be placed in a media collection in the backend rather than in the hard coded `src/assets/images/verk/` folder in the frontend. Use `collections.mediaCollectionMappings` in `config.ts` to map the id of the collection with doodles to the id of the media collection that holds the images in the backend. ([9fd9d0e](https://github.com/slsfi/digital-edition-frontend-ng/commit/9fd9d0e7ab003e2d0dc3fd18c6e8c0edba88d7f5), [02d3d21](https://github.com/slsfi/digital-edition-frontend-ng/commit/02d3d21fbdc24f785e29db6a80acbe8409e91d0d))
- Illustration image path mapping to media collections is performed solely based on the presence of the CSS class name `est_figure_graphic` on `img` elements – not as previously based on the image `src` containing `assets/images/verk/` in it. Thus, illustration images that are to be mapped to media collections must have just the image file names in the `src` attributes, rather than `images/verk/<filename>` as previously. Images with absolute URLs in `src` are never mapped regardless of class names. ([2b4f4e6](https://github.com/slsfi/digital-edition-frontend-ng/commit/2b4f4e6fed6020562e0927c8a72969662a80e536))
- Fixing image paths in collection pages from `images/` to `assets/images/` is done specifically at the start of `src` attribute values – not for any occurrence of the string `images/`. ([111f902](https://github.com/slsfi/digital-edition-frontend-ng/commit/111f9022c4771f271cb812fc9c887c0faa93ece3))

### Removed

- Legacy settings from Angular configuration file. ([fbfc51c](https://github.com/slsfi/digital-edition-frontend-ng/commit/fbfc51c52b3681e265a28db0132b247fb3b136df))



## [1.0.1] – 2023-12-07

### Added

- Matching text color to page break toggle labels in the view options popover. ([514f999](https://github.com/slsfi/digital-edition-frontend-ng/commit/514f999d2fb4965a29a7253552c67f505f2394ee))

### Changed

- Apply background colors to toggle labels only instead of the entire toggles in the view options popover. ([fc2fc38](https://github.com/slsfi/digital-edition-frontend-ng/commit/fc2fc38c64d3c4d66c2838769f9cac74f0a72a08))
- Adjust padding of facsimile page number input elements to accommodate changed spec in Ionic 7.6.0. ([34d1ab0](https://github.com/slsfi/digital-edition-frontend-ng/commit/34d1ab074e03d386f01e6fe00e1fe5e0409dcfb5))
- Move inline styles for checkbox labels on the elastic-search page to the component SCSS-file. ([8d0a766](https://github.com/slsfi/digital-edition-frontend-ng/commit/8d0a76692396c77715fa570ac32e8f19bfd6b41a))
- Deps: update Ionic to 7.6.0. ([9c66917](https://github.com/slsfi/digital-edition-frontend-ng/commit/9c66917e8df33e96c5ac115aae618c6bce453c4a))
- Deps: update Angular to 17.0.6. ([bf878ae](https://github.com/slsfi/digital-edition-frontend-ng/commit/bf878aeeeb7a6100b81f4e1e808e7913806ec5b8))



## [1.0.0] – 2023-12-05

- Initial release.



[unreleased]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.3.1...HEAD
[4.3.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.3.0...4.3.1
[4.3.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.2.3...4.3.0
[4.2.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.2.2...4.2.3
[4.2.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.2.1...4.2.2
[4.2.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.2.0...4.2.1
[4.2.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.1.1...4.2.0
[4.1.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.1.0...4.1.1
[4.1.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/4.0.0...4.1.0
[4.0.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/3.1.1...4.0.0
[3.1.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/3.1.0...3.1.1
[3.1.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/3.0.1...3.1.0
[3.0.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/3.0.0...3.0.1
[3.0.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.8...3.0.0
[2.7.9]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.8...2.7.9
[2.7.8]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.7...2.7.8
[2.7.7]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.6...2.7.7
[2.7.6]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.5...2.7.6
[2.7.5]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.4...2.7.5
[2.7.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.3...2.7.4
[2.7.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.2...2.7.3
[2.7.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.1...2.7.2
[2.7.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.7.0...2.7.1
[2.7.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.6...2.7.0
[2.6.6]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.5...2.6.6
[2.6.5]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.4...2.6.5
[2.6.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.3...2.6.4
[2.6.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.2...2.6.3
[2.6.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.1...2.6.2
[2.6.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.6.0...2.6.1
[2.6.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.5.1...2.6.0
[2.5.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.5.0...2.5.1
[2.5.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.6...2.5.0
[2.4.6]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.5...2.4.6
[2.4.5]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.4...2.4.5
[2.4.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.3...2.4.4
[2.4.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.2...2.4.3
[2.4.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.1...2.4.2
[2.4.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.4.0...2.4.1
[2.4.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.3.2...2.4.0
[2.3.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.3.1...2.3.2
[2.3.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.3.0...2.3.1
[2.3.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.2.2...2.3.0
[2.2.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.2.1...2.2.2
[2.2.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.2.0...2.2.1
[2.2.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.1.1...2.2.0
[2.1.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.1.0...2.1.1
[2.1.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/2.0.0...2.1.0
[2.0.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.8.2...2.0.0
[1.8.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.8.1...1.8.2
[1.8.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.8.0...1.8.1
[1.8.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.7.0...1.8.0
[1.7.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.6.5...1.7.0
[1.6.5]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.6.4...1.6.5
[1.6.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.6.3...1.6.4
[1.6.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.6.2...1.6.3
[1.6.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.6.1...1.6.2
[1.6.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.6.0...1.6.1
[1.6.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.8...1.6.0
[1.5.8]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.7...1.5.8
[1.5.7]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.6...1.5.7
[1.5.6]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.5...1.5.6
[1.5.5]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.4...1.5.5
[1.5.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.3...1.5.4
[1.5.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.2...1.5.3
[1.5.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.1...1.5.2
[1.5.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.5.0...1.5.1
[1.5.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.4.4...1.5.0
[1.4.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.4.3...1.4.4
[1.4.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.4.2...1.4.3
[1.4.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.4.1...1.4.2
[1.4.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.4.0...1.4.1
[1.4.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.3.4...1.4.0
[1.3.4]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.3.3...1.3.4
[1.3.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.3.2...1.3.3
[1.3.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.3.1...1.3.2
[1.3.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.3.0...1.3.1
[1.3.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.2.3...1.3.0
[1.2.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.1.1...1.2.0
[1.1.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/slsfi/digital-edition-frontend-ng/compare/1.0.3...1.1.0
[1.0.3]: https://github.com/slsfi/digital-edition-frontend-ng/compare/v1.0.2...1.0.3
[1.0.2]: https://github.com/slsfi/digital-edition-frontend-ng/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/slsfi/digital-edition-frontend-ng/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/slsfi/digital-edition-frontend-ng/releases/tag/v1.0.0

[4.3.1-production.1]: https://github.com/slsfi/vonwright-frontend/compare/4.2.3-production.1...4.3.1-production.1
[4.2.3-production.1]: https://github.com/slsfi/vonwright-frontend/compare/4.2.1-production.1...4.2.3-production.1
[4.2.1-production.1]: https://github.com/slsfi/vonwright-frontend/compare/4.1.0-production.1...4.2.1-production.1
[4.1.0-production.1]: https://github.com/slsfi/vonwright-frontend/compare/4.0.0-production.1...4.1.0-production.1
[4.0.0-production.1]: https://github.com/slsfi/vonwright-frontend/compare/3.1.1-production.1...4.0.0-production.1
[3.1.1-production.1]: https://github.com/slsfi/vonwright-frontend/compare/3.0.1-production.1...3.1.1-production.1
[3.0.1-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.7.9-production.1...3.0.1-production.1
[2.7.9-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.7.5-production.1...2.7.9-production.1
[2.7.5-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.7.0-production.1...2.7.5-production.1
[2.7.0-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.6.5-production.1...2.7.0-production.1
[2.6.5-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.6.3-production.1...2.6.5-production.1
[2.6.3-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.6.1-production.1...2.6.3-production.1
[2.6.1-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.4.6-production.1...2.6.1-production.1
[2.4.6-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.4.2-production.2...2.4.6-production.1
[2.4.2-production.2]: https://github.com/slsfi/vonwright-frontend/compare/2.4.2-production.1...2.4.2-production.2
[2.4.2-production.1]: https://github.com/slsfi/vonwright-frontend/compare/2.0.0-production.1...2.4.2-production.1
[2.0.0-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.8.2-production.1...2.0.0-production.1
[1.8.2-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.6.5-production.1...1.8.2-production.1
[1.6.5-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.6.3-production.1...1.6.5-production.1
[1.6.3-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.5.7-production.1...1.6.3-production.1
[1.5.7-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.5.6-production.1...1.5.7-production.1
[1.5.6-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.5.5-production.1...1.5.6-production.1
[1.5.5-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.5.4-production.1...1.5.5-production.1
[1.5.4-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.5.3-production.1...1.5.4-production.1
[1.5.3-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.5.2-production.1...1.5.3-production.1
[1.5.2-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.4.4-production.1...1.5.2-production.1
[1.4.4-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.4.3-production.1...1.4.4-production.1
[1.4.3-production.1]: https://github.com/slsfi/vonwright-frontend/compare/1.4.2-production.1...1.4.3-production.1
[1.4.2-production.1]: https://github.com/slsfi/vonwright-frontend/releases/tag/1.4.2-production.1
