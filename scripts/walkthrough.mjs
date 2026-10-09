// Walks through Sabhaa like a new customer and saves screenshots to docs/screens.
// Usage: npm run dev, then: node scripts/walkthrough.mjs
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import { chromium } from "playwright";

// When Sabhaa's database is connected, sign-up is real. The walkthrough then uses a
// throwaway account and deletes it (and its company) at the end.
const env = fs.existsSync(".env.local") ? Object.fromEntries([...fs.readFileSync(".env.local", "utf8").matchAll(/^([A-Z0-9_]+)=(.+)$/gm)].map((m) => [m[1], m[2].trim()])) : {};
const admin = env.SUPABASE_SERVICE_ROLE_KEY ? createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }) : null;
const EMAIL = `zz-walkthrough-${Date.now()}@example.com`;
const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const browser = await chromium.launch();
const problems = [];
const watch = (page, label) => {
  page.on("console", (m) => m.type() === "error" && problems.push(`[${label}] ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => problems.push(`[${label}] PAGE ERROR ${e.message.slice(0, 200)}`));
};
const overflow = async (page, label, width) => {
  const w = await page.evaluate(() => document.documentElement.scrollWidth);
  if (w > width + 1) problems.push(`[${label}] sideways overflow ${w - width}px`);
};

const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
watch(desk, "desktop");
await desk.goto(BASE, { waitUntil: "networkidle" });
await desk.waitForTimeout(1500);
await desk.screenshot({ path: "docs/screens/01-landing-hero.png" });
// scroll through so reveal animations play before the full-page capture
for (let y = 0; y < 7000; y += 600) { await desk.mouse.wheel(0, 600); await desk.waitForTimeout(180); }
await desk.evaluate(() => window.scrollTo(0, 0));
await desk.waitForTimeout(400);
await desk.screenshot({ path: "docs/screens/02-landing-full.png", fullPage: true });
await overflow(desk, "landing", 1440);

await desk.goto(BASE + "/signup", { waitUntil: "networkidle" });
await desk.screenshot({ path: "docs/screens/03-signup.png" });
await desk.getByPlaceholder("Your full name").fill("Test Founder");
await desk.getByPlaceholder("you@company.com").fill(EMAIL);
await desk.getByPlaceholder("At least 8 characters").fill("a-long-password");
await desk.getByRole("button", { name: /Create account/ }).click();
await desk.waitForURL("**/onboarding");
await desk.getByPlaceholder("e.g. Sharma Dental Clinic").fill("AM First Loans");
await desk.getByPlaceholder("e.g. Indore").fill("Indore");
await desk.screenshot({ path: "docs/screens/04-onboarding-company.png" });
await desk.getByRole("button", { name: /Continue/ }).click();
await desk.waitForTimeout(500);
await desk.screenshot({ path: "docs/screens/05-onboarding-logo.png" });
await desk.getByRole("button", { name: /Continue/ }).click();
await desk.getByPlaceholder("yourcompany.com").fill("amfirstloans.com");
await desk.getByRole("button", { name: /Read my website/ }).click();
await desk.waitForTimeout(2200);
await desk.screenshot({ path: "docs/screens/06-onboarding-reading.png" });
await desk.getByRole("heading", { name: "Your brand kit and rules" }).waitFor({ timeout: 30000 });
await desk.waitForTimeout(500);
await desk.screenshot({ path: "docs/screens/07-onboarding-brand-kit.png", fullPage: true });
await desk.getByRole("button", { name: /Open my council room/ }).click();
const reached = await desk.waitForURL("**/app", { timeout: 20000 }).then(() => true, () => false);
if (!reached) problems.push("[set-up] could not save the company: " + (await desk.getByRole("alert").first().innerText().catch(() => "no message shown")));
await desk.waitForTimeout(1500);
await desk.screenshot({ path: "docs/screens/08-council-room.png", fullPage: true });
await overflow(desk, "app", 1440);

const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2 });
watch(phone, "phone");
await phone.goto(BASE, { waitUntil: "networkidle" });
await phone.waitForTimeout(1200);
await phone.screenshot({ path: "docs/screens/09-phone-landing.png" });
await overflow(phone, "phone landing", 390);
await phone.goto(BASE + "/login", { waitUntil: "networkidle" });
await phone.screenshot({ path: "docs/screens/10-phone-login.png" });
await overflow(phone, "phone login", 390);

await browser.close();
if (admin) {
  const { data } = await admin.auth.admin.listUsers({ perPage: 200 });
  for (const u of data?.users ?? []) {
    if (!/^zz-walkthrough-.*@example\.com$/.test(u.email ?? "")) continue;
    await admin.from("companies").delete().eq("created_by", u.id);
    await admin.auth.admin.deleteUser(u.id);
  }
}
console.log(problems.length ? problems.join("\n") : "Walkthrough complete: no errors, no sideways overflow.");
