import { test, expect } from "@playwright/test";

test("initial HTML has descriptive metadata and all project links without JavaScript", async ({
  browser,
  request,
}) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html.match(/data-project=/g)).toHaveLength(22);
  expect(html).toContain(
    "AI Apps, Developer Tools &amp; Projects | subdomain.wtf",
  );
  expect(html).toContain('rel="canonical" href="https://subdomain.wtf/"');

  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/");
  await expect(page).toHaveTitle(
    "AI Apps, Developer Tools & Projects | subdomain.wtf",
  );
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".hero-description")).toContainText(
    "directory of AI apps",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /22 apps and side projects by Rishabh/,
  );
  await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    await page.title(),
  );
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    "content",
    await page.locator('meta[name="description"]').getAttribute("content"),
  );
  for (const selector of [
    'meta[property="og:image:alt"]',
    'meta[name="twitter:image:alt"]',
  ]) {
    await expect(page.locator(selector)).toHaveAttribute(
      "content",
      /22 apps, tools, and side projects/,
    );
  }
  const socialImage = await request.get("/social-card.png");
  expect(socialImage.status()).toBe(200);
  const image = await socialImage.body();
  expect(image.readUInt32BE(16)).toBe(1200);
  expect(image.readUInt32BE(20)).toBe(630);
  await context.close();
});

test("JSON-LD names the site and describes the same projects as the visible directory", async ({
  page,
}) => {
  await page.goto("/");
  const json = JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent(),
  );
  expect(json["@context"]).toBe("https://schema.org");
  const graph = json["@graph"];
  const website = graph.find((node) => node["@type"] === "WebSite");
  const collection = graph.find((node) => node["@type"] === "CollectionPage");
  const person = graph.find((node) => node["@type"] === "Person");
  const list = graph.find((node) => node["@type"] === "ItemList");
  expect(website.name).toBe("subdomain.wtf");
  expect(website.url).toBe("https://subdomain.wtf/");
  expect(website.publisher["@id"]).toBe(person["@id"]);
  expect(collection.isPartOf["@id"]).toBe(website["@id"]);
  expect(collection.mainEntity["@id"]).toBe(list["@id"]);
  expect(list.numberOfItems).toBe(22);
  const visible = await page.locator(".project-card").evaluateAll((cards) =>
    cards.map((card) => ({
      name: card.dataset.name,
      url: card.querySelector(".project-link").getAttribute("href"),
      description: card.querySelector(".card-description").textContent,
    })),
  );
  expect(
    list.itemListElement.map((entry) => ({
      name: entry.item.name,
      url: entry.item.url,
      description: entry.item.description,
    })),
  ).toEqual(visible);
  expect(JSON.stringify(json)).not.toMatch(
    /SearchAction|aggregateRating|LocalBusiness/,
  );
});

test("the sitemap covers the canonical crawl graph and robots permits fetching it", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  const result = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    const internalPages = [...document.querySelectorAll("a[href]")]
      .map((a) => new URL(a.href))
      .filter((url) => url.origin === location.origin)
      .map((url) => url.pathname);
    return {
      parseError: Boolean(doc.querySelector("parsererror")),
      urls: [...doc.querySelectorAll("loc")].map((node) => node.textContent),
      crawlPaths: [...new Set(internalPages)],
    };
  }, xml);
  expect(result.parseError).toBe(false);
  expect(result.urls).toEqual(["https://subdomain.wtf/"]);
  expect(result.crawlPaths).toEqual(["/"]);
  expect(xml).not.toContain("<lastmod>");
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Allow: /");
  expect(await robots.text()).toContain(
    "Sitemap: https://subdomain.wtf/sitemap.xml",
  );
});

test("filtered views stay shareable and noindex while reset restores homepage indexing", async ({
  page,
}) => {
  await page.goto("/?q=sidenotes");
  await expect(page.locator(".project-card:visible")).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://subdomain.wtf/",
  );
  await page.getByRole("searchbox").fill("not-an-existing-project");
  await page.getByRole("button", { name: /Clear search & filters/ }).click();
  await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.getByRole("button", { name: "Creative 3", exact: true }).click();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});

test("missing pages use a real 404 and the error document is explicitly noindex", async ({
  request,
}) => {
  const response = await request.get("/missing-seo-test-route");
  expect(response.status()).toBe(404);
  expect(await response.text()).toContain('content="noindex, follow"');
  expect(await response.text()).toContain('href="/"');
  const artifact = await request.get("/404.html");
  expect(await artifact.text()).toContain('content="noindex, follow"');
});
