# Directory launch notes

Scope: the public directory at https://subdomain.wtf/, not a release audit of the independent products it links to. Reviewed December 18, 2026.

## Contact

Visitors can use the footer’s Reach out email link to contact **07rishabhjain@gmail.com**. Rishabh owns that inbox. The link uses the visitor’s email app; it does not submit a web form or guarantee email delivery. Its address and accessible name are checked in the browser suite.

Per Rishabh’s launch scope, no issue-reporting flow or monitoring/alert service is required. No test email or announcement has been sent.

## Verification

Validation on December 18, 2026: `npm run build` succeeded; `npm test` passed all 3 catalog checks; `npm run test:cross-browser` passed 59 checks with 1 explicitly skipped WebKit forced-colors case and no failures.

- The build and catalog checks validate all 18 projects and preferred domains, including Sidenotes.
- The same browser suite runs in Chromium, Firefox, and WebKit, including search, category combinations, sorting, shared URLs, empty-state recovery, random-project navigation, no-JavaScript fallback, and SEO checks.
- Layout checks cover 375, 428, 768, 1280, and 1920 CSS pixels. A separate 320px reflow test checks horizontal overflow, keyboard access to the horizontally scrolling category filters, and email contact access.
- Axe checks include WCAG 2 A/AA, 2.1 AA, and 2.2 AA rule tags. Additional checks cover skip-link focus, named controls, selected states, polite live results, and reduced motion. Forced-colors emulation is checked in Chromium and Firefox; Playwright WebKit does not support it and that case is explicitly skipped.
- Fixes include a focusable skip-link destination, 320px hero sizing, larger project-address click targets, and a visible selected-filter outline in forced colors.
- Native Safari was also checked on the deployed directory: project content was exposed through the accessibility tree, a project landing page opened, and searching `android` returned RunLocal with “1 project of 18”. This is a limited native smoke test, not exhaustive Safari coverage.
- Search Console verification and sitemap Success were confirmed by the owner earlier in this project. No new submission was needed for these changes.

Automated checks do not establish full accessibility conformance. A VoiceOver listening test remains open because the available automation cannot capture system audio. Three real first-time visitor sessions also remain open; the owner will arrange the people. Use [the prepared test](visitor-test.md), record actual observations, and fix any blockers before a broad announcement.

## Announcement draft

Suggested first channel: a personal LinkedIn post, where the maker can introduce the collection and gather replies. This is a suggestion and a draft; nothing has been posted.

> I’ve put my side projects in one place: https://subdomain.wtf/
>
> It’s a directory of 18 apps, tools, and experiments, with search and categories to help you find something useful.
>
> Three places to start:
> - Sidenotes — linked notes, canvases, and boards for your train of thought.
> - Browser Control — an AI browser assistant for questions, tabs, and repeatable workflows.
> - Bean Yourself — browser tools for images, PDFs, audio, video, text, and data.
>
> Have a look and tell me which one you’d try. You can also use Reach out in the footer to email me feedback.

Before posting, finish the real visitor sessions and the VoiceOver check above. Keep the announcement’s project count aligned with the live catalog.
