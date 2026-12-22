# Cross-cutting TODOs

This document tracks cross-cutting TODOs that should stay visible outside local code comments.

## Client IP forwarding in v5.0.0

**Planned breaking change.** Have nginx resolve the client IP and forward a single address to Express. Forks behind a trusted upstream proxy can prepare in v4.x by [enabling the two real IP directives](PROJECT-CUSTOMIZATION.md#client-ip-forwarding). Verify that nginx logs the client IP before switching defaults. Otherwise all visitors behind the proxy could share its SSR rate limit.

- In [`nginx.conf`](../nginx.conf), change `proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;` to `proxy_set_header X-Forwarded-For $remote_addr;`. Keep `set_real_ip_from` and `real_ip_header` commented out by default.
- Change the `app.ssr.trustProxyHops` default in [`src/project/config.ts`](../src/project/config.ts) and its fallback in [`src/server.ts`](../src/server.ts) from `2` to `1`. Express then needs to trust only nginx. Keep both the hop limit and `trustedProxyAddresses` configurable for other deployments.
- Document the rollout order in the [fork migration notes](breaking-changes/README.md). Enable and verify real IP resolution first, then update nginx forwarding before or alongside the app image. If nginx still sends `client, HAProxy` when Express switches to one trusted hop, Express will identify HAProxy as the client.
- Test the HAProxy chain, local Compose and direct Node connections. Verify that two different public IPv4 addresses have independent SSR rate limits and that client-supplied forwarding headers cannot override the resolved IP. Update the configuration reference, customization guide and changelog.

Review the Express limit of 1,200 dynamic requests per minute separately once production traffic confirms that the limiter distinguishes client IPs. Try a lower limit with [`SSR_RATE_LIMIT_LIMIT`](DEPLOYMENT.md#runtime-environment-settings) and check whether legitimate users on shared networks receive HTTP 429 responses.

## X-Forwarded-Proto handling in v5.0.0

**Planned breaking change.** Update [`nginx.conf`](../nginx.conf) alongside the client IP change. The current map passes through any non-empty `X-Forwarded-Proto` value, regardless of who connected to nginx.

- Use nginx's `$scheme` by default. Accept a single `http` or `https` value only from a configured, trusted upstream proxy. Fall back to `$scheme` for missing, invalid or multi-value headers.
- Check the connecting proxy's address using [`$realip_remote_addr`](https://nginx.org/en/docs/http/ngx_http_realip_module.html#var_realip_remote_addr). After real IP resolution, `$remote_addr` can identify the visitor. Retain Express's immediate-peer check in [`src/server.ts`](../src/server.ts).
- Document how forks enable protocol forwarding and verify that their TLS-terminating proxy overwrites client-supplied values.
- Test HTTPS through HAProxy, local HTTP through Compose and direct Node requests. Verify that untrusted clients cannot override the protocol. Check the protocol received by Express as well as canonical and Open Graph URLs, since `app.siteURLOrigin` can mask forwarding errors.

## HTTP method restrictions in v5.0.0

**Planned breaking change.** Allow `GET` and `HEAD` for frontend pages and static files in both [`nginx.conf`](../nginx.conf) and [`src/server.ts`](../src/server.ts). The base app sends authentication and search `POST` requests to the configured backend APIs.

- Before rollout, check whether health checks or other integrations need `OPTIONS`. [HAProxy's `option httpchk`](https://www.haproxy.com/documentation/haproxy-configuration-tutorials/reliability/health-checks/) defaults to `OPTIONS /` when no method or path is specified. Adjust the probe or explicitly support `OPTIONS` where required.
- Reject unsupported methods with [`405 Method Not Allowed`](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.6) and an `Allow` header listing the methods supported by the requested resource. In Express, do this before static routing, SSR rate limiting and Angular rendering.
- Cover static and dynamic routes through nginx and directly against Express. Verify that rejected requests consume no SSR quota. Document exceptions for forks that proxy API routes through the same nginx server in the [fork migration notes](breaking-changes/README.md).

## nginx rate limiting for SSR backend

- nginx rate limiting is currently not enabled; app-level limiting is handled in `src/server.ts` (`express-rate-limit`).
- Consider re-enabling nginx edge rate limiting later for defense in depth.
- Why postponed: correct per-user limiting in nginx depends on verified real client IP forwarding/trust configuration across proxy chain(s) (for example LB/HAProxy/nginx). A wrong config can collapse many users into one bucket or trust spoofable headers.

## TypeScript compiler follow-ups

Consider these changes to the shared [TypeScript configuration](../tsconfig.json):

- **Enable `noPropertyAccessFromIndexSignature`:** define explicit types for [`src/project/config.ts`](../src/project/config.ts) and other affected dictionary values, then distinguish known properties from dynamic keys before enabling the check.

## Prebuilt collection TOCs and dedicated TOC pages

### Optional JSON prebuild

This work can proceed independently of the UI redesign. Keep live API loading available for editions that need to publish TOC changes without rebuilding and redeploying.

- Fetch each configured public collection's TOC once per build. When `app.i18n.multilingualCollectionTableOfContents` is enabled, fetch each language version once. Share the results across the [sitemap generator](../prebuild-generate-sitemap.js), the [static menu generator](../prebuild-generate-static-collection-menus.js) and future TOC pages. Keep protected data out of public build artifacts.
- Generate the original JSON tree for the interactive menu and a flattened version in reading order for navigation. Evaluate a compact index for [`TextChangerComponent`](../src/app/components/text-changer/text-changer.component.ts) that retains titles, chapter IDs and positions. Check that previous/next links and document titles match the live TOC.
- Load these files on demand through [`CollectionTableOfContentsService`](../src/app/services/collection-toc.service.ts). Serve JSON as separate, cacheable assets in the browser. During SSR, read local files directly and cache immutable data across requests by collection and data locale. Keep sorting and selection state private to each request. This avoids repeated backend calls and flattening.

### Dedicated collection TOC pages

For large collections, repeating thousands of links in every SSR response increases HTML size and makes Stencil's document inspection expensive. Forks can already disable the static placeholder with `app.prebuild.staticCollectionMenus: false` while keeping `app.ssr.collectionSideMenu: false`. The interactive browser menu and previous/next links remain available.

- Consider a visible, localized `collection/:collectionID/toc` page linked from every collection page. Decide where to place the link during the redesign. Render ordinary links to enabled front matter, texts and chapters so readers and crawlers can reach them without JavaScript. Consider linked pagination for very large TOCs.
- Keep the interactive side menu and previous/next navigation on reading pages. Once the dedicated pages provide equivalent discovery, assess retiring the static HTML fragments and their localhost HTTP requests. See [Route prerendering after the redesign](#route-prerendering-after-the-redesign).

## Route prerendering after the redesign

**Status: postponed in full until the planned UI redesign**, including replacing Ionic with Angular Material and/or custom elements. Investigation completed in October 2026; prerendering has not been enabled in the app.

### Main blocker: device-dependent initial layout

- [`PlatformService`](../src/app/services/platform.service.ts) uses the request user agent during SSR and the browser user agent after bootstrap. Prerendering has no live request/user agent, so the current app produces desktop HTML for every visitor.
- This changes structure and behavior, not just styling. The [collection introduction page](../src/app/pages/collection/introduction/collection-introduction.page.html) places text navigation in the toolbar on desktop and below the content on mobile; its separate TOC initially opens on desktop but stays closed on mobile. The [shared app shell](../src/app/app.component.html) also changes sidebar/backdrop behavior, so home and content are not exempt.
- Serving desktop HTML to mobile users would change the layout when Angular starts. Hydration is currently disabled, so the browser already recreates the rendered DOM and reloads content; the extra layout change could make that transition more disruptive. See [Hydration migration](#hydration-migration).
- Design requirement for the future overhaul: the initial HTML should support both layouts without knowing the request user agent. Different desktop/mobile presentations can remain, using responsive placement and styling. Replacing Ionic alone will not resolve this if templates still select their initial structure through user-agent sniffing.
- Desktop/mobile prerender variants or desktop prerendering with mobile SSR are technically possible, but require custom build/dispatch and cache handling. Merely forwarding mobile requests to the existing Node handler would still serve the same prerendered HTML. Avoid investing in these workarounds ahead of the redesign.

### Intended scope and configuration

- **Stage 1:** prerender the home route (`''`) and `content`. `home` is an alias redirect to `''`; preserve its HTTP redirect rather than treating it as another content page. Start with an explicit route allowlist rather than selecting every non-parameterized path: some routes depend on query parameters, authentication, or parameterized lazy children.
- **Stage 2:** enable prerendering of `collection/:collectionID/introduction` through another config flag. Enumerate configured collection IDs as strings with Angular's `getPrerenderParams()`, respecting introduction feature settings, per-collection exclusions, and actual content availability in each locale. Retain `PrerenderFallback.Server` for introductions outside the generated set.
- Alongside introductions, allow [dedicated collection TOC pages](#dedicated-collection-toc-pages) to be prerendered independently. Use the same parameter enumeration and server fallback, applying the TOC page's own eligibility rules. Generate each public TOC from validated JSON once per collection and interface locale, even when locales share the source data. If paginated, give each page a distinct route path and enumerate it too.
- Keep public collection text pages on runtime SSR. Angular can prerender `[innerHTML]` when the content is available at build time, but requests with different `views`, `q` or `position` query parameters receive the same prerendered document for a given path.
- Proposed settings under `app.prebuild` in [`config.ts`](../src/project/config.ts), **not implemented**:

  ```typescript
  prerender: {
    enabled: false,
    routes: ['', 'content'],
    collectionIntroductions: false,
    collectionTocPages: false
  }
  ```

- The master flag must default to disabled. Disabling it must preserve current rendering modes, including client rendering of protected routes when auth is enabled. Auth protection must take precedence over prerender selection, and feature-based route filtering must still apply. Config changes require rebuilding and redeploying.

### Findings and implementation starting points

- **Existing build supports mixed modes:** Angular 22.2.1's installed application builder already runs the prerender pipeline with the current `outputMode: "server"`. Keep the integrated browser/server build and Node SSR fallback. Extend [`prebuild-generate-routes.js`](../prebuild-generate-routes.js) to emit selected `RenderMode.Prerender` entries before the `RenderMode.Server` wildcard; do not edit ignored generated route files manually. See [Angular hybrid rendering](https://angular.dev/guide/ssr).
- **Prototype verified feasibility:** a temporary production build emitted home, content, and collection 203's introduction in Swedish and Finnish (six pages). Build-output checks passed. Node served the emitted HTML without API requests, including unprefixed URLs and introduction URLs with query parameters. This established feasibility, not production readiness; the original generated route configuration was restored.
- **Fix render-time origin and path handling:** Angular's request tokens are null during prerendering. [`DocumentHeadService`](../src/app/services/document-head.service.ts) used the temporary build server's `localhost` origin instead of `app.siteURLOrigin`. [`ServerRouterNavigationSourceService`](../src/app/services/router-navigation-source.service.ts) used an early `router.url` snapshot, causing content/introduction pages to receive home metadata and navigation state. Add reliable prerender origin/path handling, preserving locale/base-path rules and current request-based SSR behavior.
- **Fail the build on missing content:** the prototype initially built successfully despite blocked backend requests. Markdown and introduction loading currently catch errors and return empty/error content. When prerendering is enabled, required content must be validated and loading failures, empty data, or missing-file responses must fail the build rather than publish incomplete pages. Preserve the intended runtime error behavior for ordinary SSR/browser requests.
- **Serve and cache generated HTML deliberately:** [`nginx.conf`](../nginx.conf) needs route-specific `index.html` lookups for localized and default-language URLs, retaining Node fallback for other routes. Use revalidation or a short HTML cache lifetime. [`src/server.ts`](../src/server.ts) uses Express's default revalidation policy for explicit prerendered HTML file URLs, while clean prerender URLs pass through the SSR limiter before Angular serves them. Keep hashed asset caching separate, and ensure redeployment removes stale prerendered files when the feature is disabled.
- **Reuse existing compression:** [`Dockerfile`](../Dockerfile) already runs `npm run compress` after the build, and that script includes HTML recursively under `dist/app/browser`. Ensure route HTML receives `.gz` siblings where eligible and nginx serves them through the existing `gzip_static` setup.
- **Content becomes a build-time snapshot:** the backend must be reachable during builds, and backend edits to prerendered content require rebuilding/redeploying. Generate and validate all emitted locales, not just the default-language sitemap URLs.
- **Performance scope:** prerendering removes API fetching and Angular rendering from the initial server response. It does not automatically accelerate navigation within the running app or eliminate browser content refetching/reconstruction. Hydration can support startup DOM/data reuse; faster in-app navigation needs its own content caching/loading strategy. Large introduction HTML still needs transfer and parsing; the tested Swedish introduction was about 933 kB uncompressed. Measure API latency, server rendering, transfer, and browser work separately before promising loading-time improvements.

### Verification and documentation when resumed

- Add generator coverage for flags off/on, auth precedence, feature filtering, parameter enumeration, and exclusions. Validate emitted HTML/content/SEO in every locale and ensure missing backend content fails the build.
- Check that prerendered TOC pages expose the expected links in the initial HTML, including links between pages if paginated. Verify that direct requests serve the generated HTML without fetching TOC data or rendering the page again.
- Extend [`test-build-output.js`](../scripts/test-build-output.js), [`test-ssr-smoke.js`](../scripts/test-ssr-smoke.js), and server middleware checks for mixed SSR/prerender/CSR behavior. The smoke runner currently recognizes `ng-server-context="ssr"` only; prerendered roots use `"ssg"`.
- Verify mobile/desktop initial layouts and browser startup, unprefixed/default-locale handling, redirects, query-driven behavior, SSR fallback, nginx HTML caching, gzip delivery, and removal of stale output when disabled.
- Document the implemented config in [CONFIGURATION.md](CONFIGURATION.md) and [PROJECT-CUSTOMIZATION.md](PROJECT-CUSTOMIZATION.md), implementation details in [DEVELOPMENT.md](DEVELOPMENT.md), build/deployment implications in [DEPLOYMENT.md](DEPLOYMENT.md), and the released behavior in [CHANGELOG.md](../CHANGELOG.md).

## Hydration migration

Current status:

- Client hydration is intentionally not enabled; no hydration provider is registered because Ionic's underlying Stencil components do not currently support SSR hydration with Angular. See [Application architecture](DEVELOPMENT.md#application-architecture) and [ionic-team/ionic-framework#30490](https://github.com/ionic-team/ionic-framework/issues/30490).
- `ngSkipHydration` is used only on Angular component hosts, never on plain HTML elements.
- Facsimile image viewers are explicitly marked with `ngSkipHydration` as a temporary safeguard.
- Media-collection thumbnails are also resolved through `FacsimileImageService`; in auth-enabled mode, browser `src` can become a blob URL after bootstrap.

Current temporary markers:

- [`src/app/components/collection-text-types/facsimiles/facsimiles.component.ts`](../src/app/components/collection-text-types/facsimiles/facsimiles.component.ts)
- [`src/app/dialogs/modals/fullscreen-image-viewer/fullscreen-image-viewer.modal.ts`](../src/app/dialogs/modals/fullscreen-image-viewer/fullscreen-image-viewer.modal.ts)
- [`src/app/components/gallery-thumb-image/gallery-thumb-image.component.ts`](../src/app/components/gallery-thumb-image/gallery-thumb-image.component.ts)
- [`src/app/app.component.html`](../src/app/app.component.html) (auth-enabled mode: `top-menu` and `main-side-menu` are marked with `ngSkipHydration`)

Related implementation notes:

- [`src/app/components/collection-text-types/facsimiles/facsimiles.component.ts`](../src/app/components/collection-text-types/facsimiles/facsimiles.component.ts)
- [`src/app/dialogs/modals/fullscreen-image-viewer/fullscreen-image-viewer.modal.ts`](../src/app/dialogs/modals/fullscreen-image-viewer/fullscreen-image-viewer.modal.ts)
- [`src/app/components/gallery-thumb-image/gallery-thumb-image.component.ts`](../src/app/components/gallery-thumb-image/gallery-thumb-image.component.ts)
- [`src/app/pages/media-collection/media-collection.page.ts`](../src/app/pages/media-collection/media-collection.page.ts)

Why:

- In auth-enabled mode, browser rendering may replace URL-based image `src` values with blob URLs after bootstrap.
- If hydration is enabled later, this can cause SSR/client DOM differences unless initial `src` is deterministic.
- This also applies to media-collection thumbnail images resolved via `FacsimileImageService`.

Exit criteria:

1. Hydration is enabled in the app.
2. Facsimile and media-collection image `src` initialization is made hydration-safe (deterministic SSR/client initial value).
3. Remove `ngSkipHydration` markers and remove/update the local TODO comments above.
