# SEO audit and implementation report

- Date: 18 December 2026 (Asia/Kolkata)
- Project: subdomain.wtf
- Canonical website: https://subdomain.wtf/

Scope: the directory in this repository, its Vercel aliases, generated crawler files, and filter URLs. The 18 linked project subdomains are separate websites; their applications and search configurations were not changed.

## Executive assessment

The directory was already crawlable: the homepage returned HTTP 200, all 18 projects and their real links were present before JavaScript ran, robots.txt permitted crawling, and the sitemap pointed to the canonical homepage. There was no observed critical homepage indexing blocker.

The main improvements are more descriptive search presentation, explicit site identity, consistent metadata generated from one configuration, and tighter indexing boundaries around utility and filter URLs. These are practical improvements beyond Lighthouse’s basic SEO checks. This report does not assign an invented overall SEO score or promise ranking gains.

Both local mobile Lighthouse runs scored **100/100 for SEO, performance, accessibility, and best practices**. Those are Lighthouse category results, not a measure of search visibility or a complete SEO audit.

## Architecture and intended indexing

- Rendering: a Node.js build script generates static HTML; Vercel serves the `dist/` directory. There is no frontend framework, client router, database, CMS, or application API.
- Content: `data/projects.json` supplies the 18 project cards, descriptions, categories, canonical outbound links, and two alternate project addresses. Sidenotes uses only `sidenotes.subdomain.wtf`.
- Public landing page: `https://subdomain.wtf/` is the single intended indexable page on this host.
- Query state: `q`, `category`, and `sort` change the displayed directory. These remain shareable, with the canonical URL pointing to `/` and explicit `noindex, follow` for those variants.
- Utilities: `/robots.txt`, `/sitemap.xml`, and `/projects.json` are generated. The JSON catalog is public but receives `X-Robots-Tag: noindex`.
- Missing pages: unknown URLs return a custom HTTP 404. The fallback HTML also contains `noindex, follow`.
- Assets: self-hosted Manrope WOFF2, one deferred JavaScript file, one CSS file, SVG icons, PNG/ICO favicon variants, and a 1200×630 social image. There are no third-party runtime scripts.
- Alternate hosts: HTTP and `www` were already permanent redirects to HTTPS and the apex domain. The two stable production Vercel aliases now have explicit permanent redirects to the apex. Other Vercel aliases receive `noindex` headers; they are not private or authenticated merely because they are excluded from indexing.

## Material findings and completed repairs

| Priority | URL / source                        | Before and consequence                                                                                                                                 | Completed change                                                                                                                                                                                                                                         |
| -------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Medium   | `/`, `scripts/build.mjs`            | The title “subdomain.wtf — Curiosity, shipped.” conveyed the brand but little about the directory’s contents.                                          | Changed the title to “AI Apps, Developer Tools & Projects \| subdomain.wtf”; clarified the visible introductory paragraph while keeping the headline and visual design.                                                                                  |
| Medium   | `/`, JSON-LD                        | The page described a `CollectionPage` with a list, but did not provide an explicit homepage `WebSite` entity for the directory’s site name.            | Added a connected `WebSite`, `CollectionPage`, `Person`, and `ItemList` graph with stable IDs and canonical URLs. Listed projects still come from the same catalog as the visible cards.                                                                 |
| Medium   | `/404`, fallback document           | Unknown URLs correctly returned 404, but requesting the static `/404` artifact directly returned HTTP 200 with an error page and no noindex directive. | Added noindex metadata to the shared error document and an explicit `/404` response header. The directly requested artifact’s HTTP 200 remains a documented hosting exception; it is excluded from indexing rather than treated as a valid landing page. |
| Medium   | `/?q=…`, `/?category=…`, `/?sort=…` | The variants had a canonical hint but no explicit indexing policy, and JavaScript could render a subset or an empty result.                            | Added Vercel `X-Robots-Tag: noindex, follow` rules and matching rendered robots metadata. Resetting the controls restores the homepage’s default robots metadata. Crawling remains allowed so these directives can be observed.                          |
| Low      | Stable `.vercel.app` hosts          | The production fallback returned an HTTP 200 copy of the homepage, with a correct apex canonical.                                                      | Added permanent redirects for the two stable production aliases; other Vercel aliases receive noindex headers.                                                                                                                                           |
| Low      | `/projects.json`                    | A public machine-readable copy of the catalog had no explicit indexing policy.                                                                         | Added `X-Robots-Tag: noindex`; the download remains available.                                                                                                                                                                                           |
| Low      | Metadata and social previews        | Titles, descriptions, canonical origin, counts, and schema facts were spread across the build template. Social image descriptions were absent.         | Added `src/seo.config.mjs`; synchronized standard, Open Graph, and Twitter metadata; added creator, locale, image type and alt descriptions, and large-image preview permission. The social-card generator now reads the catalog count.                  |

The title is 51 characters and the current description is 157 characters. These are useful editorial sizes, not protocol limits or guarantees about Google’s chosen snippets.

## All 14 technical SEO topics

| Topic                          | Assessment                                                                | Evidence / applicability                                                                                                                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| robots.txt                     | Pass                                                                      | Public origin serves HTTP 200 with `User-agent: *`, `Allow: /`, and the absolute sitemap URL. No blocks prevent observing noindex rules.                                                                                                                                       |
| XML sitemap                    | Pass                                                                      | Parses as XML and includes exactly `https://subdomain.wtf/`. The root page is the entire canonical crawl graph on this host. No query variants, utilities, error pages, or separate project hosts are included.                                                                |
| Sitemap index                  | Not applicable                                                            | One URL fits in one sitemap. Adding an index provides no discovery benefit here.                                                                                                                                                                                               |
| Image/video sitemap extensions | Not applicable                                                            | The site has a decorative illustration, icons, and a social preview, not a substantive searchable image/video library.                                                                                                                                                         |
| URL structure                  | Pass                                                                      | Existing apex URL is preserved. `/index` and `/index.html` already redirect to `/`. Query parameters are interface state, not new indexable landing pages.                                                                                                                     |
| Redirects                      | Pass after deployment verification                                        | HTTP and `www` use permanent redirects. Stable Vercel aliases are configured as permanent redirects. Working project URLs were preserved.                                                                                                                                      |
| Initial rendering              | Pass                                                                      | HTTP response contains all 18 cards, descriptions, links, metadata, and JSON-LD. No-JavaScript browser checks confirm the collection remains usable.                                                                                                                           |
| Soft 404s                      | Pass for missing paths; artifact exception mitigated                      | A fabricated missing URL returns HTTP 404 with useful recovery content. The directly accessible `/404` static artifact is HTTP 200 but explicitly noindex; no blanket redirect sends missing pages to the homepage.                                                            |
| Meta robots / X-Robots-Tag     | Pass after deployment verification                                        | Homepage remains indexable with `max-image-preview:large`. Known filter parameters, error artifact, raw JSON, and public Vercel variants receive the intended indexing restrictions. No crawler directive is described as access control.                                      |
| Heading hierarchy              | Pass                                                                      | One visible H1, a directory H2, and project H3 headings. The established headline remains intact; descriptive copy explains the topic. Hidden empty-state content appears only when relevant.                                                                                  |
| Internal linking               | Pass                                                                      | Every intended canonical page on this single-page host is reachable. All 18 external projects use real anchors with project names and domain labels. Sitemap coverage matches same-origin HTML navigation.                                                                     |
| Structured data                | Pass for local syntax and content checks; external eligibility unverified | JSON-LD parses, entity references connect correctly, and list names, URLs, and descriptions match all visible cards. Google’s site-name system supports homepage `WebSite` markup. No product ratings, reviews, fabricated organization, or retired `SearchAction` were added. |
| Breadcrumbs                    | Not applicable                                                            | A single landing page has no content hierarchy requiring a trail. Adding a one-item breadcrumb would not help navigation.                                                                                                                                                      |
| IndexNow                       | Not enabled; optional                                                     | No existing integration. No keys or automatic submissions were added, and no URLs were submitted to search services.                                                                                                                                                           |

## Page and content audit

| Page / route                   | Title                             | Description                              | Canonical / index policy                       | Content                                                                    |
| ------------------------------ | --------------------------------- | ---------------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------- |
| `/`                            | Descriptive, unique for this site | Catalog count and useful tool categories | Absolute HTTPS apex canonical; indexable       | 18 original project summaries, categories, direct links, and maker context |
| Filter and sort query variants | Same page title                   | Same directory description               | Apex canonical; noindex, follow                | Client-side view state; no new doorway pages                               |
| Unknown URL                    | Clear error title                 | Not needed for an excluded error page    | HTTP 404; noindex, follow                      | Recovery link to the directory                                             |
| `/404`                         | Same error title                  | Not needed                               | Explicit noindex; hosting artifact is HTTP 200 | Not linked or included in sitemap                                          |

The page answers navigational intent: discovering Rishabh’s projects and reaching the right app. Natural topic language covers AI apps, developer utilities, creative tools, notes, and browser tools. No keyword-volume research or rank estimates were invented. Branded searches for `subdomain.wtf` and the actual project names are the most direct fit for this directory; the broader category terms are descriptive context.

The site should not create 18 nearly identical local project pages merely to manufacture search entry points. Detailed tutorials, comparisons, or case studies could be useful later if they provide distinct, maintained content. That would be a separate architecture/content decision.

## Performance, assets, and mobile

Method: Lighthouse **12.8.2**, mobile form factor with simulated throttling, against the local production build served on `127.0.0.1:4173`. One baseline run and one final run used the same browser and configuration. The local server lacks Vercel’s production compression/cache behavior; those diagnostic warnings are not evidence that the deployed CDN lacks compression.

| Measurement               | Baseline | After changes |
| ------------------------- | -------- | ------------- |
| Lighthouse SEO            | 100      | 100           |
| Lighthouse performance    | 100      | 100           |
| Lighthouse accessibility  | 100      | 100           |
| Lighthouse best practices | 100      | 100           |
| First Contentful Paint    | 1.1 s    | 1.1 s         |
| Largest Contentful Paint  | 1.6 s    | 1.6 s         |
| Total Blocking Time       | 40 ms    | 10 ms         |
| Cumulative Layout Shift   | 0        | 0             |

Small differences between single runs, including blocking time, are normal lab variation and do not establish a performance improvement. TBT is a lab diagnostic, not a measurement of field INP. No CrUX, field Core Web Vitals, or Search Console performance data was available for this audit.

Responsive browser checks passed at widths 375, 428, 768, 1280, and 1920 pixels, with no horizontal page overflow or missing assets. Existing axe WCAG A/AA checks passed. Some compact labels and secondary links remain smaller than the first skill’s suggested 16px text / 44px target design preferences; those suggestions are not universal Google indexing requirements. A broader readability/touch-target redesign was not undertaken as part of this SEO repair.

The social PNG is already approximately 60 KB at the standard 1200×630 size. Converting that compatibility-focused sharing asset to AVIF is unnecessary. Decorative artwork is SVG, the header icon has fixed dimensions and empty alt text inside an already named home link, fonts are self-hosted and preloaded, and JavaScript is deferred.

## Security, ownership, and trust

- Production uses HTTPS. The observed homepage response included `Strict-Transport-Security: max-age=63072000`, content-type protections, a restrictive CSP, and a referrer policy.
- The page identifies its maker and links to the existing personal website and GitHub repository.
- No accounts, submissions, analytics, advertisements, or collection of user-entered searches were added. Query state lives in the URL and browser; there is no backend search service in this project.
- A dedicated privacy/contact page is not a prerequisite for indexing this static directory. Add a truthful disclosure if data collection is introduced later; do not publish legal boilerplate that describes nonexistent processing.
- Public Vercel previews remain publicly accessible. Noindex is not an authentication mechanism.

## Implementation checklist

- [x] Audit live initial responses, canonical variants, robots.txt, sitemap, utility routes, and a missing path.
- [x] Preserve the static rendering strategy and all project destinations.
- [x] Add a descriptive title and naturally descriptive introductory copy.
- [x] Centralize metadata, site facts, and image details.
- [x] Add accurate connected site, page, creator, and collection structured data.
- [x] Add social image alt text and large preview permission.
- [x] Add indexing rules for query variants, utilities, error artifacts, and Vercel aliases.
- [x] Keep the sitemap canonical-only, without fabricated modification dates.
- [x] Verify initial HTML, no-JavaScript content, sitemap/crawl alignment, schema/list consistency, and filter/reset behavior.
- [x] Run local mobile Lighthouse before and after, without claiming field performance.
- [x] Record post-deployment HTTP and rendered verification below.
- [ ] Review Search Console indexing, chosen canonicals, and search performance when authorized access is available.

## Changed files

| File                      | Purpose                                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/seo.config.mjs`      | Shared canonical identity, editorial metadata, social image details, and JSON-LD generation            |
| `scripts/build.mjs`       | Generate consistent metadata, crawl files, descriptive intro, and excluded error HTML                  |
| `src/app.js`              | Keep rendered robots directives aligned with shareable query state                                     |
| `vercel.json`             | Permanent production-alias redirects and conditional/noindex headers                                   |
| `scripts/social-card.mjs` | Read the project count from the catalog when regenerating the image                                    |
| `tests/seo.spec.mjs`      | Five SEO journey checks using raw responses, parsed XML, browser metadata, and no-JavaScript rendering |
| `README.md`               | Maintenance instructions, indexing boundaries, and links to this report                                |

Validation completed locally: three catalog tests and fifteen browser tests passed, including the five new SEO checks and the existing accessibility/responsiveness checks. Original full Lighthouse and response evidence is retained in the ignored `artifacts/seo/` folder rather than published as site content.

## Production verification

Verified on the production deployment of source commit `4190ae0`, after the metadata changes in `1798534`:

| Request / journey                                                                  | Observed result                                                                                                                                     |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `https://subdomain.wtf/`                                                           | HTTP 200; new descriptive title; canonical `https://subdomain.wtf/`; 18 cards in initial and rendered HTML; no noindex response directive           |
| `/?q=sidenotes` and `/?q=`                                                         | HTTP 200; `X-Robots-Tag: noindex, follow`; apex canonical                                                                                           |
| `/?category=Creative` and `/?sort=az`                                              | HTTP 200; `X-Robots-Tag: noindex, follow`; apex canonical                                                                                           |
| `/?utm_source=audit`                                                               | HTTP 200; no accidental noindex rule for unrelated tracking parameters; apex canonical                                                              |
| `/projects.json`                                                                   | HTTP 200; `X-Robots-Tag: noindex`                                                                                                                   |
| `/404`                                                                             | HTTP 200 static artifact; `X-Robots-Tag: noindex, follow` and matching noindex HTML metadata                                                        |
| `/seo-audit-missing-page`                                                          | HTTP 404; noindex fallback HTML and recovery link                                                                                                   |
| `/robots.txt`, `/sitemap.xml`                                                      | HTTP 200; expected crawler rules and one canonical sitemap URL                                                                                      |
| `subdomain-wtf.vercel.app/?category=Creative`                                      | Browser lands at `https://subdomain.wtf/?category=Creative`; two Creative cards display, styles load, and rendered robots metadata includes noindex |
| `subdomain-wtf-rishabhs-projects-06f2ff81.vercel.app/`                             | Browser lands at `https://subdomain.wtf/`; all 18 cards and styles load                                                                             |
| Unique deployment host `subdomain-4aknk8v6v-rishabhs-projects-06f2ff81.vercel.app` | HTTP 200; observed `X-Robots-Tag: noindex`; correct apex canonical; all 18 cards and CSS still work                                                 |

Production host checks also exposed that Vercel needed explicit `/` redirect rules alongside the catch-all rules in this configuration. Those rules are now included; both the root and a query-bearing navigation were verified after the correction. No client-side redirect is needed.

JSON-LD in the deployed DOM exposes the expected `Person`, `WebSite`, `CollectionPage`, and `ItemList` graph. Vercel reports the source deployment as ready and promoted with the apex and `www` aliases assigned. This establishes deployed behavior and crawl/index eligibility, not Google’s chosen canonical, successful indexing, or rankings.

## Monitoring and next steps

1. With authorized Search Console access, inspect `https://subdomain.wtf/`: fetched HTML, indexing eligibility, Google-selected canonical, site-name rendering, and the sitemap report. Code and HTTP eligibility do not prove actual indexing.
2. Review query impressions, clicks, and indexed URLs after Google has recrawled the updated page. There is no guaranteed recrawl interval or ranking increase.
3. Keep project descriptions accurate and prune broken destinations. Run the build and tests when catalog entries change; regenerate the social image if its count changes.
4. Check field Core Web Vitals once sufficient real-user data exists. The current local lab measurements do not replace that data.
5. Validate future schema changes with Schema.org’s validator. If a supported rich-result type is deliberately introduced later, use Google’s Rich Results Test separately; the current directory markup does not promise a carousel, rating display, or sitelinks search box.
6. Consider a richer content strategy only where real tutorials or case studies help visitors. No backlink purchases, keyword stuffing, automatic thin pages, or search-engine submissions were introduced.

Search Console access and external rich-result validation were not available/performed. No verification tokens, new credentials, subscriptions, or indexing submissions were requested or configured.

## Reference sources

- [Google: writing descriptive title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: site names and homepage WebSite structured data](https://developers.google.com/search/docs/appearance/site-names)
- [Google: canonical URLs and consolidation signals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: robots metadata and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google: retirement of the sitelinks search box](https://developers.google.com/search/blog/2024/10/sitelinks-search-box)
- [Schema.org: CollectionPage](https://schema.org/CollectionPage)
- [Sitemaps protocol](https://www.sitemaps.org/protocol.html)
- [Vercel: static configuration, conditional headers, and redirects](https://vercel.com/docs/project-configuration/vercel-json)

The 14-topic coverage follows the explicitly requested web-seo skill’s topic inventory, adapted from [The Website Specification’s SEO category](https://specification.website/spec/seo/) by Joost de Valk and contributors, CC BY 4.0. Assessments above concern this website’s evidence and applicability, rather than treating every optional upstream practice as mandatory.
