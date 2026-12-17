import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";

// Rasterize the source SVG for browsers and home screens that need PNG or ICO.
const svg = await readFile(new URL("../public/favicon.svg", import.meta.url));
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  await page.setContent(`<style>html,body{margin:0;background:transparent}img{display:block;width:100vw;height:100vh}</style><img alt="" src="data:image/svg+xml;base64,${svg.toString("base64")}">`);
  await page.locator("img").evaluate(image => image.decode());
  let favicon;
  for (const [size, name] of [[32, "favicon-32.png"], [180, "apple-touch-icon.png"], [512, "icon-512.png"]]) {
    await page.setViewportSize({ width: size, height: size });
    const png = await page.screenshot({ omitBackground: true });
    await writeFile(new URL(`../public/${name}`, import.meta.url), png);
    if (size === 32) favicon = png;
  }
  // Modern ICO containers can embed a PNG frame without a bitmap conversion.
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = 32;
  header[7] = 32;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(favicon.length, 14);
  header.writeUInt32LE(22, 18);
  await writeFile(new URL("../public/favicon.ico", import.meta.url), Buffer.concat([header, favicon]));
  console.log("Exported PNG icons and favicon.ico from public/favicon.svg");
} finally {
  await browser.close();
}
