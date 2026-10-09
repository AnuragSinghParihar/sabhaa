// Exports the Sabhaa logo as transparent PNG files into public/brand.
// Usage: npm run dev (port 3200), then: npm run brand
import { chromium } from "playwright";
const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
await page.goto(BASE + "/brand-assets", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: "html,body{background:transparent!important}" });
for (const id of ["logo-light", "logo-dark", "mark-light", "mark-dark", "app-icon"]) {
  await page.locator(`#${id}`).screenshot({ path: `public/brand/sabhaa-${id}.png`, omitBackground: true });
  console.log("saved public/brand/sabhaa-" + id + ".png");
}
await browser.close();
