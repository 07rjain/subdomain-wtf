import { chromium } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";

const projectCount = JSON.parse(
  await readFile(new URL("../data/projects.json", import.meta.url), "utf8"),
).length;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto("http://127.0.0.1:4173/");
await page.evaluate((projectCount) => {
  document.body.innerHTML = `<main style="height:630px;padding:57px 72px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden"><div style="font-size:27px;font-weight:800;letter-spacing:-1px">subdomain<span style="color:#7a826b">.wtf</span></div><div><p style="font-size:13px;letter-spacing:3px;font-weight:700;color:#778361;margin:0 0 25px">A PERSONAL COLLECTION BY RISHABH</p><h1 style="font-size:110px;line-height:1.05;letter-spacing:-6px;margin:0">Curiosity,<br><em style="font-family:Georgia,serif;font-weight:400">shipped.</em></h1></div><p style="font-size:17px;color:#737e61;margin:0">${projectCount} projects. One little domain. A few good rabbit holes.</p><div style="position:absolute;right:100px;top:145px;width:290px;height:290px;background:#d9ef8b;border-radius:55px;transform:rotate(12deg);display:flex;align-items:center;justify-content:center;font-size:170px;color:#536a2f">✳</div><span style="position:absolute;right:66px;bottom:80px;background:#252922;color:#d9ef8b;padding:16px 25px;border-radius:10px;font:22px monospace;transform:rotate(-6deg)">*.subdomain.wtf ↗</span></main>`;
}, projectCount);
await page.evaluate(() => document.fonts.ready);
await mkdir("public", { recursive: true });
await page.screenshot({ path: "public/social-card.png" });
await browser.close();
console.log("Created public/social-card.png");
