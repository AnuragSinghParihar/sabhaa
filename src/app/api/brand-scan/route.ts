import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

/**
 * Reads a company's public website and pulls out what a brand kit needs:
 * name, description, logo, colours, fonts, contact details and social links.
 * No AI is involved; everything returned was found on the page.
 */

const PRIVATE = [/^127\./, /^10\./, /^192\.168\./, /^172\.(1[6-9]|2\d|3[01])\./, /^169\.254\./, /^0\./, /^::1$/, /^f[cd]/i, /^fe80/i];

/** Only public web addresses: this endpoint must never be usable to reach private or internal machines. */
async function safeUrl(raw: string): Promise<URL> {
  const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  if (!/^https?:$/.test(url.protocol)) throw new Error("Only http and https addresses are allowed.");
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("That address is not a public website.");
  const ips = isIP(host) ? [host] : (await lookup(host, { all: true })).map((a) => a.address);
  if (!ips.length || ips.some((ip) => PRIVATE.some((re) => re.test(ip)))) throw new Error("That address is not a public website.");
  return url;
}

async function get(raw: string, limit = 1_500_000): Promise<{ url: URL; text: string }> {
  let url = await safeUrl(raw);
  for (let hop = 0; hop < 4; hop++) {
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(9000), headers: { "user-agent": "SabhaaBrandScan/1.0 (+brand kit setup)", accept: "text/html,text/css,*/*" } });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      url = await safeUrl(new URL(res.headers.get("location")!, url).href); // every redirect is re-checked
      continue;
    }
    if (!res.ok) throw new Error(`The website answered with an error (${res.status}).`);
    const buf = await res.arrayBuffer();
    return { url, text: new TextDecoder().decode(buf.slice(0, limit)) };
  }
  throw new Error("The website redirected too many times.");
}

const attr = (tag: string, name: string) => new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, "i").exec(tag)?.[1]?.trim() ?? "";
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const strip = (s: string) => decode(s.replace(/<[^>]+>/g, " "));

function colours(css: string) {
  const counts = new Map<string, number>();
  for (const m of css.matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi)) {
    let h = m[1].toLowerCase();
    if (h.length === 3) h = [...h].map((c) => c + c).join("");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    if (Math.max(r, g, b) - Math.min(r, g, b) < 28) continue; // skip greys, black and white
    counts.set(`#${h}`, (counts.get(`#${h}`) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([hex]) => hex);
}

export async function POST(req: Request) {
  try {
    const { website } = (await req.json()) as { website?: string };
    if (!website?.trim()) return Response.json({ error: "Enter your website address." }, { status: 400 });
    const { url, text: html } = await get(website.trim());

    const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
    const meta = (key: string) => {
      const tag = metas.find((t) => new RegExp(`(name|property)\\s*=\\s*["']${key}["']`, "i").test(t));
      return tag ? decode(attr(tag, "content")) : "";
    };
    const links = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
    const abs = (href: string) => { try { return new URL(href, url).href; } catch { return ""; } };
    const hrefs = [...html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);

    const icon = links.filter((l) => /rel\s*=\s*["'][^"']*(apple-touch-icon|icon)/i.test(l)).map((l) => abs(attr(l, "href"))).filter(Boolean);
    const sheets = links.filter((l) => /rel\s*=\s*["']stylesheet/i.test(l)).map((l) => abs(attr(l, "href"))).filter(Boolean).slice(0, 2);
    let css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n") + [...html.matchAll(/style\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]).join(";");
    for (const s of sheets) css += "\n" + (await get(s, 600_000).then((r) => r.text).catch(() => ""));

    const social = (re: RegExp) => hrefs.map(abs).find((h) => re.test(h)) ?? "";
    const fonts = [...new Set([...css.matchAll(/font-family\s*:\s*["']?([A-Za-z][A-Za-z0-9 \-]{2,30})["']?/g)].map((m) => m[1].trim()))]
      .filter((f) => !/^(inherit|initial|system-ui|sans-serif|serif|monospace|ui-|var|Arial|Helvetica|Segoe|Roboto Mono|Menlo|Consolas)/i.test(f)).slice(0, 3);
    const title = strip(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "");
    const headings = [...html.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi)].map((m) => strip(m[1])).filter((h) => h.length > 3 && h.length < 140).slice(0, 8);
    const themeColour = meta("theme-color");
    const body = strip(html.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, " "));

    return Response.json({
      website: url.origin,
      name: meta("og:site_name") || title.split(/[|·–—-]/)[0].trim(),
      title,
      description: meta("description") || meta("og:description"),
      logo: meta("og:image") ? abs(meta("og:image")) : (icon[0] ?? ""),
      icon: icon[0] ?? abs("/favicon.ico"),
      colours: [...new Set([...(/^#[0-9a-f]{6}$/i.test(themeColour) ? [themeColour.toLowerCase()] : []), ...colours(css)])].slice(0, 6),
      fonts,
      headings,
      phone: decode(hrefs.find((h) => h.startsWith("tel:"))?.slice(4) ?? ""),
      email: decode(hrefs.find((h) => h.startsWith("mailto:"))?.slice(7).split("?")[0] ?? ""),
      social: {
        instagram: social(/instagram\.com\//i), linkedin: social(/linkedin\.com\//i), facebook: social(/facebook\.com\//i),
        youtube: social(/youtube\.com\/|youtu\.be\//i), x: social(/(twitter|x)\.com\//i), whatsapp: social(/wa\.me\/|api\.whatsapp\.com/i),
      },
      // Sites built entirely with JavaScript send almost no text; say so instead of pretending.
      thin: body.length < 400,
      words: body.split(" ").length,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Could not read that website.";
    return Response.json({ error: /fetch failed|ENOTFOUND|timeout|aborted/i.test(msg) ? "We couldn't reach that website. Check the address and try again." : msg }, { status: 400 });
  }
}
