import { readFile, mkdir, rm, cp, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { icon } from "../src/icons.mjs";
import { seoConfig, createStructuredData } from "../src/seo.config.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const projects = JSON.parse(
  await readFile(path.join(root, "data/projects.json"), "utf8"),
);
export const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const categories = [
  "All projects",
  "AI & agents",
  "Developer tools",
  "Everyday",
  "Creative",
  "Learning",
];

function card(project, index) {
  const host = new URL(project.url).hostname;
  const search = [
    project.name,
    project.tagline,
    project.description,
    project.category,
    host,
    ...project.tags,
    ...(project.aliases ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return `<article class="project-card ${project.featured ? "is-featured" : ""}" data-project="${escape(project.id)}" data-name="${escape(project.name)}" data-category="${escape(project.category)}" data-search="${escape(search)}" data-index="${index}">
    <div class="card-top"><span class="project-icon ${escape(project.color)}">${icon(project.icon)}</span><span class="card-category">${escape(project.category)}</span>${project.featured ? '<span class="featured-dot" title="A good place to start"><span class="sr-only">Featured project</span>✳</span>' : ""}</div>
    <h3><a class="project-link" href="${escape(project.url)}" target="_blank" rel="noopener noreferrer">${escape(project.name)}${icon("arrow", "card-arrow")}<span class="sr-only"> (opens in a new tab)</span></a></h3>
    <p class="tagline">${escape(project.tagline)}</p>
    <p class="card-description">${escape(project.description)}</p>
    <ul class="card-tags" aria-label="Topics">${project.tags.map((tag) => `<li>${escape(tag)}</li>`).join("")}</ul>
    <div class="card-domain"><span class="domain-prefix" aria-hidden="true">↳</span><a href="${escape(project.url)}" target="_blank" rel="noopener noreferrer">${escape(host)}<span class="sr-only"> (opens in a new tab)</span></a></div>
    ${(project.aliases ?? []).map((alias) => `<div class="card-alias">Also <a href="${escape(alias)}" target="_blank" rel="noopener noreferrer">${escape(new URL(alias).hostname)}<span class="sr-only"> (redirects; opens in a new tab)</span></a></div>`).join("")}
  </article>`;
}

const structuredData = createStructuredData(projects);
const description = seoConfig.description(projects.length);
const socialImage = new URL(seoConfig.socialImage.path, seoConfig.siteUrl).href;

const html = `<!doctype html>
<html lang="${escape(seoConfig.language)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f7f7f2">
  <title>${escape(seoConfig.title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="author" content="${escape(seoConfig.creator.name)}">
  <meta name="robots" content="${escape(seoConfig.robots)}">
  <link rel="canonical" href="${escape(seoConfig.siteUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escape(seoConfig.siteName)}">
  <meta property="og:locale" content="${escape(seoConfig.locale)}">
  <meta property="og:title" content="${escape(seoConfig.title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(seoConfig.siteUrl)}">
  <meta property="og:image" content="${escape(socialImage)}">
  <meta property="og:image:width" content="${seoConfig.socialImage.width}">
  <meta property="og:image:height" content="${seoConfig.socialImage.height}">
  <meta property="og:image:type" content="${escape(seoConfig.socialImage.type)}">
  <meta property="og:image:alt" content="${escape(seoConfig.imageAlt(projects.length))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(seoConfig.title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${escape(socialImage)}">
  <meta name="twitter:image:alt" content="${escape(seoConfig.imageAlt(projects.length))}">
  <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" sizes="any">
  <link rel="icon" href="/favicon-32.png?v=2" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" sizes="180x180">
  <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>
  <script src="/app.js" defer></script>
</head>
<body id="top">
  <a class="skip-link" href="#projects">Skip to projects</a>
  <header class="site-header wrap">
    <a class="wordmark" href="/" aria-label="subdomain.wtf home"><img class="brand-mark" src="/favicon.svg?v=2" width="33" height="33" alt="">subdomain<span class="wordmark-suffix">.wtf</span></a>
    <nav aria-label="Main navigation"><a class="nav-projects" href="#projects">The projects <span>${String(projects.length).padStart(2, "0")}</span></a><a class="github-link" href="https://github.com/07rjain/subdomain-wtf" target="_blank" rel="noopener noreferrer">${icon("github")}<span>GitHub</span>${icon("arrow", "nav-arrow")}<span class="sr-only"> (opens in a new tab)</span></a></nav>
  </header>
  <main>
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy"><p class="eyebrow"><span class="tiny-spark" aria-hidden="true">✳</span> A PERSONAL COLLECTION BY RISHABH</p>
      <h1 id="hero-title">Curiosity,<br><span class="hero-italic">shipped.</span><span class="hero-period" aria-hidden="true">✳</span></h1>
      <p class="hero-description">A directory of AI apps, developer tools, and creative side projects by Rishabh. Useful tools, weekend experiments, and a few <span class="nowrap">“what ifs.”</span></p>
      <a class="explore-link" href="#projects">Find your next rabbit hole <span aria-hidden="true">↓</span></a></div>
      <div class="hero-art" aria-hidden="true">
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <span class="art-caption">INDEPENDENTLY BUILT.<br>ENDLESSLY CURIOUS.</span>
        <div class="floating-tile tile-notes lilac">${icon("notes")}<span>think it.</span></div>
        <div class="floating-tile tile-code blue">${icon("terminal")}<span>build it.</span></div>
        <div class="hero-sticker"><svg viewBox="0 0 120 120"><path d="m60 0 10 37 33-20-20 33 37 10-37 10 20 33-33-20-10 37-10-37-33 20 20-33L0 60l37-10-20-33 33 20z" fill="currentColor"/></svg><span>what<br>the fun.</span></div>
        <div class="floating-tile tile-ship peach">${icon("send")}<span>ship it.</span></div>
        <span class="art-domain">*.subdomain.wtf <span>↗</span></span><span class="art-doodle">a place for the side quests</span>
        <svg class="doodle-arrow" viewBox="0 0 100 75"><path d="M5 7C63-3 25 55 82 55m-13-11 15 12-17 10"/></svg>
      </div>
    </section>
    <section class="collection wrap" id="projects" aria-labelledby="collection-title" tabindex="-1">
      <div class="collection-heading"><div><p class="eyebrow section-eyebrow">THE EVER-GROWING INDEX</p><h2 id="collection-title">A few things I’ve made<span class="project-total">${String(projects.length).padStart(2, "0")}</span></h2></div><p class="collection-note">Different ideas. Same curiosity.</p></div>
      <div class="directory-controls" hidden>
        <form class="search-form" role="search"><label for="project-search" class="sr-only">Search projects</label>${icon("search")}<input type="search" id="project-search" name="q" placeholder="Find a project, tool, or rabbit hole…" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd></form>
        <label class="sort-control"><span>Sort by</span><select id="sort"><option value="featured">Featured first</option><option value="az">Name: A–Z</option><option value="za">Name: Z–A</option></select>${icon("down")}</label>
      </div>
      <div class="filter-row" hidden><div class="category-filters" role="group" aria-label="Filter projects by category">${categories.map((category, i) => `<button class="filter-button ${i === 0 ? "is-active" : ""}" type="button" data-filter="${i === 0 ? "all" : escape(category)}" aria-pressed="${i === 0}">${escape(category)}<span>${i === 0 ? projects.length : projects.filter((p) => p.category === category).length}</span></button>`).join("")}</div><p class="results-label" id="result-count" role="status" aria-live="polite" aria-atomic="true">${projects.length} projects</p></div>
      <noscript><p class="noscript-note">All ${projects.length} projects are listed below. Enable JavaScript to search and filter.</p></noscript>
      <div class="project-grid" id="project-grid">${projects.map(card).join("\n")}</div>
      <div class="empty-state" hidden><span class="empty-icon">${icon("search")}</span><h3>No rabbit holes here. Yet.</h3><p>Try a different search or explore another category.</p><button class="reset-button" type="button">Clear search & filters ${icon("arrow")}</button></div>
      <div class="collection-end"><span aria-hidden="true">✳</span><p>That’s the collection. For now.</p><button class="surprise-button" type="button" hidden>${icon("shuffle")}Surprise me<span class="sr-only"> — open a random project in a new tab</span>${icon("arrow")}</button></div>
    </section>
    <aside class="about-strip wrap" aria-label="About the maker"><div><span class="about-label">A NOTE FROM THE MAKER</span><p>Some ideas are useful.<br>Some just need to exist.</p></div><div class="about-copy"><p>I’m Rishabh. I make things that scratch an itch, answer a question, or turn an ordinary task into something a little better. This is where those side quests live.</p><a href="https://www.bothrarishabh.com" target="_blank" rel="noopener noreferrer">A little more about me ${icon("arrow")}<span class="sr-only"> (opens in a new tab)</span></a></div></aside>
  </main>
  <footer class="site-footer wrap"><a class="footer-wordmark" href="/">subdomain.wtf <span aria-hidden="true">✳</span></a><p>Made with curiosity by <a href="https://www.bothrarishabh.com" target="_blank" rel="noopener noreferrer">Rishabh<span class="sr-only"> (opens in a new tab)</span></a>.</p><nav class="footer-links" aria-label="Footer links"><a class="reach-out" href="mailto:${escape(seoConfig.creator.email)}?subject=${encodeURIComponent("Hello from subdomain.wtf")}" aria-label="Reach out to Rishabh by email">Reach out ${icon("arrow")}</a><a href="#top" class="back-top">Back to top ↑</a></nav></footer>
</body>
</html>`;

await rm(path.join(root, "dist"), { recursive: true, force: true });
await mkdir(path.join(root, "dist"), { recursive: true });
await cp(path.join(root, "public"), path.join(root, "dist"), {
  recursive: true,
});
await cp(path.join(root, "src/style.css"), path.join(root, "dist/style.css"));
await cp(path.join(root, "src/app.js"), path.join(root, "dist/app.js"));
await writeFile(path.join(root, "dist/index.html"), html);
await writeFile(
  path.join(root, "dist/projects.json"),
  JSON.stringify(projects, null, 2),
);
await writeFile(
  path.join(root, "dist/robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", seoConfig.siteUrl).href}\n`,
);
await writeFile(
  path.join(root, "dist/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(seoConfig.siteUrl)}</loc></url></urlset>\n`,
);
await writeFile(
  path.join(root, "dist/404.html"),
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page not found · subdomain.wtf</title><link rel="stylesheet" href="/style.css"><main class="not-found wrap"><p class="eyebrow">404 · A WRONG TURN</p><h1>This rabbit hole<br>doesn’t go anywhere.</h1><p>There are plenty of good ones back in the collection.</p><a class="explore-link" href="/">Back to the projects ↗</a></main></html>',
);
console.log(`Built ${projects.length} projects → dist/`);
