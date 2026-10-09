"use client";

import { ArrowLeft, ArrowRight, Check, ImagePlus, Loader2, Plus, ShieldCheck, TriangleAlert, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Seal } from "@/components/robot";
import { Logo } from "@/components/logo";
import { authHeader } from "@/lib/supabase";
import { INDUSTRIES, LANGUAGES, RULES, type Company, type Scan } from "@/lib/company";

const FIELD = "mt-1.5 h-12 w-full rounded-xl border border-line bg-white/60 px-4 text-sm text-ink outline-none placeholder:text-soft/55 focus:border-ink focus:ring-2 focus:ring-marigold/40";
const STEPS = ["Company", "Logo", "Links", "Reading", "Brand kit"];
const READERS = [
  { name: "Khoji", text: "Opening your website" },
  { name: "Kosh", text: "Collecting facts: name, contact, what you offer" },
  { name: "Rangrez", text: "Picking up your colours and fonts" },
  { name: "Kavach", text: "Preparing rules for your industry" },
];

function LogoDrop({ label, hint, value, onChange, tone }: { label: string; hint: string; value: string; onChange: (v: string) => void; tone: "light" | "dark" }) {
  const input = useRef<HTMLInputElement>(null);
  const read = (file?: File) => {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => onChange(String(r.result));
    r.readAsDataURL(file);
  };
  return (
    <div>
      <p className="text-xs font-semibold text-soft">{label}</p>
      <button type="button" onClick={() => input.current?.click()} className={`mt-1.5 grid h-36 w-full place-items-center overflow-hidden rounded-2xl border border-dashed border-line transition-colors hover:border-marigold ${tone === "light" ? "bg-white" : "bg-ink"}`}>
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element -- a file the user just picked
          <img src={value} alt={label} className="max-h-24 max-w-[80%] object-contain" />
        ) : (
          <span className={`flex flex-col items-center gap-1.5 text-xs ${tone === "light" ? "text-soft" : "text-paper/60"}`}><ImagePlus className="size-5" /> Choose a file</span>
        )}
      </button>
      <p className="mt-1.5 text-xs text-soft/80">{hint}</p>
      <input ref={input} type="file" accept="image/png,image/svg+xml,image/webp,image/jpeg" hidden onChange={(e) => read(e.target.files?.[0])} />
    </div>
  );
}

export function Wizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [c, setC] = useState<Company>({
    name: "", industry: INDUSTRIES[0], city: "", language: "Hindi", logo: "", logoTransparent: "",
    website: "", social: { instagram: "", linkedin: "", facebook: "", youtube: "" },
    description: "", colours: [], fonts: [], phone: "", email: "", banned: [], requiredLine: "",
  });
  const [scan, setScan] = useState<Scan | null>(null);
  const [scanError, setScanError] = useState("");
  const [reader, setReader] = useState(0);
  const [word, setWord] = useState("");
  const set = (patch: Partial<Company>) => setC((v) => ({ ...v, ...patch }));

  // Step 3: read the website for real, while the council animation plays.
  useEffect(() => {
    if (step !== 3) return;
    let off = false;
    const tick = setInterval(() => setReader((n) => Math.min(READERS.length - 1, n + 1)), 1100);
    (async () => {
      const started = Date.now();
      let found: Scan | null = null;
      let problem = "";
      if (c.website.trim()) {
        const res = await fetch("/api/brand-scan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ website: c.website }) }).catch(() => null);
        const body = res ? await res.json().catch(() => null) : null;
        if (res?.ok) found = body as Scan;
        else problem = body?.error ?? "We couldn't reach that website.";
      } else problem = "No website given, so nothing was read. You can fill in your brand kit by hand.";
      await new Promise((r) => setTimeout(r, Math.max(0, 4600 - (Date.now() - started)))); // let the reading animation finish
      if (off) return;
      const rules = RULES[c.industry] ?? RULES.Other;
      setScan(found);
      setScanError(problem);
      setC((v) => ({
        ...v,
        name: v.name || found?.name || "",
        description: found?.description || v.description,
        colours: found?.colours ?? [],
        fonts: found?.fonts ?? [],
        phone: found?.phone ?? "",
        email: found?.email ?? "",
        website: found?.website ?? v.website,
        social: {
          instagram: v.social.instagram || found?.social.instagram || "", linkedin: v.social.linkedin || found?.social.linkedin || "",
          facebook: v.social.facebook || found?.social.facebook || "", youtube: v.social.youtube || found?.social.youtube || "",
        },
        banned: rules.banned,
        requiredLine: rules.requiredLine,
      }));
      setStep(4);
    })();
    return () => {
      off = true;
      clearInterval(tick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once when the reading step opens
  }, [step]);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const finish = async () => {
    localStorage.setItem("sabhaa.company", JSON.stringify(c)); // keeps the logo previews on this device
    const headers = await authHeader();
    if (headers.authorization) {
      setSaving(true);
      setSaveError("");
      // logos are not uploaded yet, so they are left out of what is sent
      const res = await fetch("/api/company", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify({ ...c, logo: "", logoTransparent: "" }) });
      setSaving(false);
      if (!res.ok) return setSaveError(((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Could not save your company.");
    }
    router.push("/app");
  };
  const canNext = step === 0 ? c.name.trim().length > 1 : true;

  return (
    <div className="relative mx-auto flex min-h-dvh max-w-3xl flex-col px-5 py-6">
            <header className="relative flex items-center justify-between">
        <Logo />
        <span className="text-xs text-soft">Step {Math.min(step + 1, 5)} of 5</span>
      </header>
      <ol className="relative mt-6 flex gap-1.5">
        {STEPS.map((s, i) => (
          <li key={s} className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-ink/10"><motion.div className="h-full bg-marigold" animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.4 }} /></div>
            <p className={`mt-1.5 hidden text-[11px] font-semibold sm:block ${i === step ? "text-ink" : "text-soft/70"}`}>{s}</p>
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.main key={step} className="relative flex-1 py-10" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
          {step === 0 && (
            <>
              <h1 className="text-3xl font-extrabold">Tell the council about your company</h1>
              <p className="mt-2 text-sm text-soft">This decides the rules they follow and the language they write in.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-soft sm:col-span-2">Company name
                  <input autoFocus value={c.name} onChange={(e) => set({ name: e.target.value })} placeholder="e.g. Sharma Dental Clinic" className={FIELD} />
                </label>
                <label className="block text-xs font-semibold text-soft">What kind of business?
                  <select value={c.industry} onChange={(e) => set({ industry: e.target.value })} className={FIELD}>{INDUSTRIES.map((i) => <option key={i} className="bg-paper-2">{i}</option>)}</select>
                </label>
                <label className="block text-xs font-semibold text-soft">City
                  <input value={c.city} onChange={(e) => set({ city: e.target.value })} placeholder="e.g. Indore" className={FIELD} />
                </label>
                <label className="block text-xs font-semibold text-soft sm:col-span-2">Second language for captions (English is always included)
                  <select value={c.language} onChange={(e) => set({ language: e.target.value })} className={FIELD}>{LANGUAGES.map((l) => <option key={l} className="bg-paper-2">{l}</option>)}</select>
                </label>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h1 className="text-3xl font-extrabold">Add your logo</h1>
              <p className="mt-2 text-sm text-soft">It goes on every poster and Reel. You can skip this and add it later.</p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <LogoDrop label="Main logo" hint="Shown on light backgrounds. PNG or SVG." value={c.logo} onChange={(v) => set({ logo: v })} tone="light" />
                <LogoDrop label="Transparent logo" hint="No background, light enough to sit on dark colours." value={c.logoTransparent} onChange={(v) => set({ logoTransparent: v })} tone="dark" />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-3xl font-extrabold">Where can people find you?</h1>
              <p className="mt-2 text-sm text-soft">The council reads your website to learn your facts, colours and contact details. Instagram and LinkedIn are where your posts will go; Facebook and YouTube are optional.</p>
              <div className="mt-7 grid gap-4">
                <label className="block text-xs font-semibold text-soft">Website
                  <input autoFocus value={c.website} onChange={(e) => set({ website: e.target.value })} placeholder="yourcompany.com" inputMode="url" className={FIELD} />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  {(["instagram", "linkedin", "facebook", "youtube"] as const).map((k) => (
                    <label key={k} className="block text-xs font-semibold text-soft"><span className="capitalize">{k === "linkedin" ? "LinkedIn" : k === "youtube" ? "YouTube" : k}</span>{(k === "facebook" || k === "youtube") && <span className="ml-1.5 font-normal text-soft/70">(optional)</span>}
                      <input value={c.social[k]} onChange={(e) => set({ social: { ...c.social, [k]: e.target.value } })} placeholder={`${k}.com/yourpage`} className={FIELD} />
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="relative h-44 w-72 overflow-hidden rounded-sm border border-ink bg-[#fdfaf3] p-4">
                {[60, 82, 70, 46, 76, 58].map((w, i) => <div key={i} className="mb-2.5 h-2.5 rounded-full bg-ink/15" style={{ width: `${w}%` }} />)}
                <div className="scanline absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-marigold/50 to-transparent" />
              </div>
              <h1 className="mt-8 text-2xl font-extrabold">Your council is reading {c.website || "your details"}</h1>
              <ol className="mt-6 w-full max-w-sm space-y-2.5 text-left">
                {READERS.map((r, i) => (
                  <motion.li key={r.name} animate={{ opacity: i <= reader ? 1 : 0.3 }} className="card flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                    <Seal who={r.name} size={36} active={i === reader} />
                    <span className="flex-1 text-sm"><span className="font-semibold">{r.name}</span> <span className="text-soft">{r.text}</span></span>
                    {i < reader ? <Check className="size-4 text-leaf" /> : i === reader ? <Loader2 className="size-4 animate-spin text-marigold" /> : null}
                  </motion.li>
                ))}
              </ol>
            </div>
          )}

          {step === 4 && (
            <>
              <h1 className="text-3xl font-extrabold">Your brand kit and rules</h1>
              <p className="mt-2 text-sm text-soft">Everything below was found on your website or comes from your industry&apos;s starter rules. Fix anything that is wrong.</p>
              {scanError && <p className="mt-4 flex gap-2 rounded-2xl border border-marigold bg-marigold/15 p-3 text-sm text-ink"><TriangleAlert className="mt-0.5 size-4 shrink-0" />{scanError}</p>}
              {scan?.thin && <p className="mt-4 flex gap-2 rounded-2xl border border-marigold bg-marigold/15 p-3 text-sm text-ink"><TriangleAlert className="mt-0.5 size-4 shrink-0" />Your website loads its text with JavaScript, so only the basics could be read. The council will read it fully before the first meeting.</p>}

              <div className="mt-6 space-y-4">
                <section className="card rounded-2xl p-5">
                  <h2 className="text-sm font-bold">About</h2>
                  <label className="mt-3 block text-xs font-semibold text-soft">Company name<input value={c.name} onChange={(e) => set({ name: e.target.value })} className={FIELD} /></label>
                  <label className="mt-3 block text-xs font-semibold text-soft">What you do, in one or two sentences
                    <textarea value={c.description} onChange={(e) => set({ description: e.target.value })} rows={3} placeholder="Describe your business the way you'd tell a customer." className={`${FIELD} h-auto py-3`} />
                  </label>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-soft">Phone<input value={c.phone} onChange={(e) => set({ phone: e.target.value })} className={FIELD} /></label>
                    <label className="block text-xs font-semibold text-soft">Email<input value={c.email} onChange={(e) => set({ email: e.target.value })} className={FIELD} /></label>
                  </div>
                </section>

                <section className="card rounded-2xl p-5">
                  <h2 className="text-sm font-bold">Colours and fonts</h2>
                  {c.colours.length ? (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {c.colours.map((hex) => (
                        <li key={hex} className="flex items-center gap-2 rounded-full border border-line bg-white/70 py-1 pr-1.5 pl-1">
                          <span className="size-6 rounded-full ring-1 ring-ink/15" style={{ background: hex }} />
                          <span className="font-mono text-xs">{hex}</span>
                          <button aria-label={`Remove ${hex}`} onClick={() => set({ colours: c.colours.filter((x) => x !== hex) })} className="grid size-5 place-items-center rounded-full text-soft hover:bg-ink/10"><X className="size-3" /></button>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="mt-2 text-sm text-soft">No brand colours were found. You can add them later in Brand Kit.</p>}
                  <p className="mt-3 text-sm text-soft">Fonts found: <span className="text-ink">{c.fonts.length ? c.fonts.join(", ") : "none detected"}</span></p>
                </section>

                <section className="card rounded-2xl p-5">
                  <h2 className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="size-4 text-leaf" /> Rules for {c.industry}</h2>
                  <p className="mt-1 text-xs text-soft">Starter rules, checked by code before any post can be published. They are not legal advice; adjust them with whoever advises you.</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {c.banned.map((b) => (
                      <li key={b} className="flex items-center gap-1.5 rounded-full bg-vermilion/10 py-1 pr-1.5 pl-3 text-xs font-semibold text-vermilion">{b}
                        <button aria-label={`Remove ${b}`} onClick={() => set({ banned: c.banned.filter((x) => x !== b) })} className="grid size-5 place-items-center rounded-full hover:bg-vermilion/20"><X className="size-3" /></button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex gap-2">
                    <input value={word} onChange={(e) => setWord(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && word.trim()) { set({ banned: [...c.banned, word.trim()] }); setWord(""); } }} placeholder="Add a phrase the council must never use" className={`${FIELD} mt-0 flex-1`} />
                    <button onClick={() => { if (word.trim()) { set({ banned: [...c.banned, word.trim()] }); setWord(""); } }} className="grid size-12 shrink-0 place-items-center rounded-xl border border-line hover:bg-ink/5" aria-label="Add phrase"><Plus className="size-4" /></button>
                  </div>
                  <label className="mt-3 block text-xs font-semibold text-soft">Line that must end every offer post (leave empty for none)
                    <input value={c.requiredLine} onChange={(e) => set({ requiredLine: e.target.value })} className={FIELD} />
                  </label>
                </section>
              </div>
            </>
          )}
        </motion.main>
      </AnimatePresence>

      {step !== 3 && (
        <footer className="relative flex items-center gap-3 border-t border-line pt-5">
          {step > 0 && <button onClick={() => setStep(step === 4 ? 2 : step - 1)} className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold hover:bg-ink/5"><ArrowLeft className="size-4" /> Back</button>}
          {saveError && <p role="alert" className="text-sm font-medium text-vermilion">{saveError}</p>}
          <button disabled={!canNext || saving} onClick={() => (step === 4 ? finish() : setStep(step + 1))} className="ml-auto inline-flex h-12 items-center gap-2 rounded-full bg-marigold px-6 font-bold text-ink transition-transform hover:scale-[1.02] disabled:opacity-40">
            {step === 4 ? "Open my council room" : step === 2 ? "Read my website" : "Continue"} <ArrowRight className="size-4" />
          </button>
        </footer>
      )}
    </div>
  );
}
