# subdomain.wtf

A directory of Rishabh’s apps, tools, and experiments. Twenty-two projects, one little domain.

**Website:** [subdomain.wtf](https://subdomain.wtf)  
**Source:** [07rjain/subdomain-wtf](https://github.com/07rjain/subdomain-wtf)

The site is static HTML, CSS, and a small JavaScript enhancement for search, category filters, sorting, and a random project button. All project cards are present in the generated HTML, so the collection works without JavaScript and is visible to search engines. Search state can be shared through the URL. Fonts are hosted locally. There are no runtime dependencies, database, accounts, analytics, or API keys.

## Develop

Use Node.js 20 or newer.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4173`. Restart the server after editing files. `PORT=3000 npm run dev` selects another port.

```sh
npm run build       # Generate the static site in dist/
npm test            # Check catalog completeness and preferred addresses
npm run test:browser # Check search, filters, sorting, links, and responsive layouts
npm run test:cross-browser # Run the same suite in Chromium, Firefox, and WebKit
```

The browser tests use an installed Google Chrome by default. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use another Chromium executable. Alternatively, run `npx playwright install chromium` and set `PLAYWRIGHT_BUNDLED_CHROMIUM=1`.

For the full browser suite, first run `npx playwright install firefox webkit`. Accessibility checks cover axe rules through WCAG 2.2 AA, skip-link focus, keyboard controls, live result messages, 320px reflow, reduced motion, and forced colors where the browser supports emulation. Automated checks do not establish complete WCAG conformance or replace a screen-reader listening test.

## Contact and launch

The footer’s **Reach out** link opens an email to **07rishabhjain@gmail.com** in the visitor’s email app. The address is configured in `src/seo.config.mjs`. No form service or account is needed.

See [the visitor test](docs/visitor-test.md) for the three-person discovery exercise and a VoiceOver listening checklist. [Launch notes](docs/launch.md) record verification, remaining human checks, and an announcement draft.

## Update the collection

Edit `data/projects.json`. Each entry has a name, short tagline, description, canonical URL, category, tags, icon, and color. Optional `aliases` list alternate addresses that redirect to the same project. Optional `featured` marks a suggested starting point. Array order is the default display order.

Use `sidenotes.subdomain.wtf` for Sidenotes. The former Notegram address is intentionally excluded. Bean Yourself and Papers a Day include their alternate domain links, without creating duplicate project cards.

Run the build and tests after editing. If the number of projects changes, update the catalog count assertions and the social image using `node scripts/social-card.mjs` with the local server running.

## SEO

`src/seo.config.mjs` is the shared source for the canonical origin, page title, description, creator identity, social image metadata, and JSON-LD. Project descriptions and counts come from `data/projects.json`. The build generates crawlable HTML, `robots.txt`, and a sitemap containing the single canonical directory page. Project subdomains are independent sites and do not belong in this host’s sitemap.

The homepage is indexable. Search, category, and sort URLs stay usable and shareable, with `noindex, follow` response headers in Vercel and matching client-side robots metadata. The error document and raw catalog JSON are excluded from indexing. Stable production `.vercel.app` aliases redirect to `subdomain.wtf`; other Vercel aliases receive `noindex` headers. Public preview URLs are still public: crawler directives do not provide authentication.

SEO browser checks verify initial HTML, metadata, structured-data relationships, canonical sitemap coverage, no-JavaScript content, filtered views, and real missing-page responses. See `docs/seo-audit.md` for the audit evidence, limitations, and monitoring checklist. No Search Console, IndexNow, or other indexing submissions run automatically.

## Deploy

Vercel uses the included `vercel.json` to run `npm run build` and serve `dist/`. The framework preset is **Other**. The GitHub repository is connected to the Vercel project so pushes to `main` deploy automatically.

The apex domain `subdomain.wtf` belongs to this directory. Existing project subdomains stay with their individual Vercel projects. Do not attach a wildcard domain to this directory: Nostalgia’s published music sites may use their own subdomains.

### Standalone landing pages

These static sites have independent Vercel deployments. The directory build does not copy them into `dist/`. For a page update, run `vercel link --project <project>` from the corresponding folder if it is not linked yet, then `vercel --prod` there and verify the custom URL. The libraries, demos, and AirInk source remain in their original repositories.

| Folder | Vercel project | Public page |
| --- | --- | --- |
| `landings/airink` | `subdomain-airink` | [AirInk](https://airink.subdomain.wtf/) |
| `landings/llm` | `subdomain-llm` | [Unified LLM Client](https://llm.subdomain.wtf/) |
| `landings/imagery` | `subdomain-imagery-sdk` | [Imagery SDK](https://imagery-sdk.subdomain.wtf/) |
| `landings/dictation` | `subdomain-dictation` | [Groq Dictation Kit](https://dictation.subdomain.wtf/) |

Publish and verify the Imagery SDK 0.4.0 (or newer) npm release before deploying the Imagery landing page’s Nano Banana 3 example. The example uses the page’s existing `edit.webp` as input.

## Content and assets

Project descriptions were checked against their live websites and project READMEs in December 2026. The directory does not report real-time availability. Icons and the hero illustration are inline SVG. Manrope is licensed under the SIL Open Font License; the license is included in `public/fonts/OFL.txt`.

The site mark is a custom S monogram with a lime domain dot. `public/favicon.svg` is the shared source for the header and browser icon. After editing it, run `npm run icons` to regenerate the PNG icons and ICO fallback; this uses the installed Google Chrome through Playwright.
