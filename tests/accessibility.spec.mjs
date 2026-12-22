import { test, expect } from "@playwright/test";

test("skip link moves keyboard focus into the directory", async ({ page, browserName }) => {
  await page.goto("/");
  // macOS WebKit uses Option-Tab to include links in keyboard navigation.
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(page.getByRole("link", { name: "Skip to projects" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#projects")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.type("android");
  await expect(page.getByRole("status")).toHaveText("1 project of 22");
  await expect(page.getByRole("searchbox")).toBeFocused();
});

test("the project controls expose names, selection, and live result messages", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("searchbox", { name: "Search projects" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Sort by" })).toBeVisible();
  const creative = page.getByRole("button", { name: "Creative 3", exact: true });
  await creative.focus();
  await page.keyboard.press("Space");
  await expect(creative).toHaveAttribute("aria-pressed", "true");
  await expect(creative).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("3 projects of 22");
  await expect(page.getByRole("status")).toHaveAttribute("aria-live", "polite");
  await expect(page.getByRole("link", { name: /Reach out to Rishabh by email/ })).toHaveAttribute(
    "href", "mailto:07rishabhjain@gmail.com?subject=Hello%20from%20subdomain.wtf",
  );
});

test("a narrow reflow viewport keeps content, filters, and contact reachable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const learning = page.getByRole("button", { name: "Learning 1", exact: true });
  await learning.focus();
  await page.keyboard.press("Enter");
  await expect(learning).toBeInViewport();
  await expect(page.locator(".project-card:visible h3")).toContainText("Papers a Day");
  const contact = page.getByRole("link", { name: /Reach out to Rishabh by email/ });
  await contact.focus();
  await expect(contact).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("reduced motion preserves the complete discovery flow", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator(".hero-period").evaluate(el => getComputedStyle(el).animationName)).toBe("none");
  await page.getByRole("searchbox").fill("sidenotes");
  await expect(page.locator(".project-card:visible")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("1 project of 22");
});

test("forced colors retains a visible selected filter", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Playwright WebKit does not emulate forced-colors");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/");
  expect(await page.evaluate(() => matchMedia("(forced-colors: active)").matches)).toBe(true);
  const filter = page.getByRole("button", { name: "All projects 22", exact: true });
  expect(await filter.evaluate(el => getComputedStyle(el).outlineStyle)).toBe("solid");
  await expect(filter).toHaveAttribute("aria-pressed", "true");
});
