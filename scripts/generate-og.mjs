// Captures the social preview images (1200×630) from the running site.
// 1. In one terminal: npm run build && npm start   (or npm run dev)
// 2. In another:      npm run og
// Uses your installed Google Chrome (or set CHROME_PATH). Output: public/images/og/<key>.png
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const base = (process.env.OG_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const launch = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text());
const slugs = [...sitemap.matchAll(/\/projects\/([^<\s]+)<\/loc>/g)].map((m) => m[1]);
const keys = ["home", ...slugs];

await mkdir("public/images/og", { recursive: true });
const browser = await chromium.launch({ ...launch, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const key of keys) {
  await page.goto(`${base}/og/${key}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `public/images/og/${key}.png`, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log(`public/images/og/${key}.png`);
}
await browser.close();
