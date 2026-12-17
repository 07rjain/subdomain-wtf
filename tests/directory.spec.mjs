import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("all projects render, search composes with filters, and reset restores everything", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator(".project-card:visible")).toHaveCount(18);
  await page
    .getByRole("button", { name: "AI & agents 6", exact: true })
    .click();
  await expect(page.locator(".project-card:visible")).toHaveCount(6);
  await expect(page.getByRole("status")).toHaveText("6 projects of 18");
  await page.getByRole("searchbox").fill("android");
  await expect(page.locator(".project-card:visible")).toHaveCount(1);
  await expect(page.locator(".project-card:visible h3")).toContainText(
    "RunLocal",
  );
  await page.getByRole("searchbox").fill("zzzz-no-project");
  await expect(page.getByText("No rabbit holes here. Yet.")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("0 projects of 18");
  await page.getByRole("button", { name: /Clear search & filters/ }).click();
  await expect(page.locator(".project-card:visible")).toHaveCount(18);
  await expect(page.getByRole("searchbox")).toBeFocused();
  expect(errors).toEqual([]);
});

test("sorting, shareable search state, and keyboard shortcuts work", async ({
  page,
}) => {
  await page.goto("/?category=Creative&sort=az");
  await expect(page.locator(".project-card:visible")).toHaveCount(2);
  await expect(
    page.locator(".project-card:visible").first().locator("h3"),
  ).toContainText("Fontpress");
  await page.locator("#sort").selectOption("za");
  await expect(
    page.locator(".project-card:visible").first().locator("h3"),
  ).toContainText("Nostalgia");
  await page
    .getByRole("button", { name: "All projects 18", exact: true })
    .click();
  await page.locator("h1").click();
  await page.keyboard.press("/");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.getByRole("searchbox").fill("sidenotes");
  await expect(page.locator(".project-card:visible")).toHaveCount(1);
  await expect(page).toHaveURL(/q=sidenotes/);
  await page.reload();
  await expect(page.getByRole("searchbox")).toHaveValue("sidenotes");
  await expect(page.locator(".project-card:visible")).toHaveCount(1);
  await page.getByRole("searchbox").press("Escape");
  await expect(page.locator(".project-card:visible")).toHaveCount(18);
});

test("links use the preferred domains and random discovery opens a listed project", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await expect(
    page.locator('[data-project="sidenotes"] .project-link'),
  ).toHaveAttribute("href", "https://sidenotes.subdomain.wtf");
  await expect(page.locator('a[href*="notegram"]')).toHaveCount(0);
  await expect(
    page.locator('a[href="https://jellykit-community.subdomain.wtf"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('a[href="https://papers-a-day.subdomain.wtf"]'),
  ).toHaveCount(1);
  const allowed = await page
    .locator(".project-link")
    .evaluateAll((links) => links.map((a) => a.href));
  // Prevent external traffic while verifying that the click opens a new project tab.
  await context.route("https://*.subdomain.wtf/**", (route) =>
    route.fulfill({ body: "Project destination" }),
  );
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: /Surprise me/ }).click();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  expect(allowed).toContain(popup.url());
  await popup.close();
});

for (const width of [375, 428, 768, 1280, 1920]) {
  test(`layout fits a ${width}px viewport and has no missing assets`, async ({
    page,
  }, testInfo) => {
    const failures = [];
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(response.url());
    });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".project-card:visible")).toHaveCount(18);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
    for (const card of await page.locator(".project-card").all()) {
      const box = await card.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    expect(failures).toEqual([]);
    await page.screenshot({
      path: `artifacts/${testInfo.project.name}/directory-${width}.png`,
      fullPage: true,
      animations: "disabled",
      timeout: 10000,
    });
  });
}

test("the directory is useful without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/");
  await expect(page.locator(".project-card")).toHaveCount(18);
  await expect(page.locator(".project-link").first()).toBeVisible();
  await expect(page.locator(".directory-controls")).toBeHidden();
  await expect(page.locator('[data-project="sidenotes"] h3')).toContainText(
    "Sidenotes",
  );
  await context.close();
});

test("the directory has no serious accessibility violations", async ({
  page,
}) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
});
