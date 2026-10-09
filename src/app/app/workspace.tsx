"use client";

import { CalendarDays, CircleCheck, CircleDashed, Inbox, Palette, Plug, ShieldCheck, Users } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Robot } from "@/components/robot";
import { MEMBERS } from "@/lib/members";
import { Logo } from "@/components/logo";
import type { Company } from "@/lib/company";

const read = () => (typeof window === "undefined" ? null : localStorage.getItem("sabhaa.company"));
const subscribe = (cb: () => void) => { window.addEventListener("storage", cb); return () => window.removeEventListener("storage", cb); };

/** The company's own council room. In this first version it shows the saved brand kit and what happens next. */
export function Workspace() {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const c: Company | null = raw ? JSON.parse(raw) : null;

  if (!c) {
    return (
      <main className="grid min-h-dvh place-items-center px-5 text-center">
        <div><Logo /><h1 className="mt-8 text-2xl font-bold">No company set up yet</h1><p className="mt-2 text-sm text-mist">Tell the council about your company first.</p>
          <Link href="/onboarding" className="mt-6 inline-flex h-12 items-center rounded-full bg-marigold px-6 font-bold text-ink">Set up my company</Link></div>
      </main>
    );
  }

  const accent = c.colours[0] ?? "#ffb224";
  const todo = [
    { done: true, icon: Palette, text: "Brand kit created from your website" },
    { done: true, icon: ShieldCheck, text: `${c.banned.length} rules set for ${c.industry}` },
    { done: !!(c.logo || c.logoTransparent), icon: Palette, text: "Logo added" },
    { done: false, icon: Plug, text: "Connect Instagram and LinkedIn" },
    { done: false, icon: Users, text: "Call your first council meeting" },
  ];

  return (
    <div className="relative min-h-dvh">
      <div className="stars pointer-events-none fixed inset-0 opacity-50" />
      <header className="relative border-b border-line bg-ink/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
          <Logo size={26} />
          <span className="h-6 w-px bg-line" />
          <span className="flex min-w-0 items-center gap-2.5">
            {(c.logoTransparent || c.logo) && (
              // eslint-disable-next-line @next/next/no-img-element -- the company's own uploaded logo
              <img src={c.logoTransparent || c.logo} alt="" className="h-7 max-w-24 rounded bg-white/90 object-contain p-0.5" />
            )}
            <span className="truncate font-display font-bold">{c.name}</span>
          </span>
          <span className="ml-auto rounded-full border border-line px-3 py-1 text-xs font-semibold text-mist">Preview · not saved to a server yet</span>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl space-y-5 px-5 py-8">
        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-[2rem] border border-line p-7 sm:p-9" style={{ background: `linear-gradient(120deg, color-mix(in oklab, ${accent} 26%, #0c0a1a), #14112a 70%)` }}>
          <p className="text-xs font-bold tracking-[0.18em] text-cream/60 uppercase">{c.industry}{c.city ? ` · ${c.city}` : ""}</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{c.name}&apos;s council room</h1>
          <p className="mt-2 max-w-xl text-sm text-cream/75">{c.description || "Your council is set up and waiting for its first meeting."}</p>
          <div className="mt-6 flex -space-x-2">
            {MEMBERS.map((m, i) => <span key={m.id} className="rounded-full bg-ink p-1 ring-2 ring-ink" title={`${m.name} · ${m.role}`}><Robot color={m.color} size={30} delay={i * 0.4} /></span>)}
          </div>
          <p className="mt-3 text-xs text-cream/60">12 council members assigned · writing in English{c.language !== "English only" ? ` and ${c.language}` : ""}</p>
        </motion.section>

        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold">Getting started</h2>
            <ul className="mt-4 space-y-2.5">
              {todo.map((t) => (
                <li key={t.text} className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm">
                  {t.done ? <CircleCheck className="size-5 shrink-0 text-mint" /> : <CircleDashed className="size-5 shrink-0 text-mist" />}
                  <span className={t.done ? "text-mist line-through decoration-white/20" : "font-semibold"}>{t.text}</span>
                  {!t.done && <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-mist">Coming next</span>}
                </li>
              ))}
            </ul>
          </section>

          <section className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold">Brand kit</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div><dt className="text-xs font-semibold text-mist">Colours</dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">{c.colours.length ? c.colours.map((h) => <span key={h} className="flex items-center gap-1.5 rounded-full border border-line py-0.5 pr-2 pl-0.5 font-mono text-xs"><span className="size-5 rounded-full" style={{ background: h }} />{h}</span>) : <span className="text-mist">None yet</span>}</dd></div>
              <div><dt className="text-xs font-semibold text-mist">Fonts</dt><dd className="mt-1">{c.fonts.join(", ") || <span className="text-mist">None detected</span>}</dd></div>
              <div><dt className="text-xs font-semibold text-mist">Contact</dt><dd className="mt-1">{[c.phone, c.email, c.website].filter(Boolean).join(" · ") || <span className="text-mist">None yet</span>}</dd></div>
              <div><dt className="text-xs font-semibold text-mist">Never say</dt><dd className="mt-1.5 flex flex-wrap gap-1.5">{c.banned.map((b) => <span key={b} className="rounded-full bg-ember/15 px-2.5 py-0.5 text-xs font-semibold text-ember">{b}</span>)}</dd></div>
              {c.requiredLine && <div><dt className="text-xs font-semibold text-mist">Always end offers with</dt><dd className="mt-1">{c.requiredLine}</dd></div>}
            </dl>
            <Link href="/onboarding" className="mt-5 inline-block text-sm font-semibold text-marigold hover:underline">Edit set-up</Link>
          </section>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          {[[Users, "Council room", "Watch the meeting live"], [CalendarDays, "Calendar", "Your planned posts"], [Inbox, "Approvals", "Swipe to approve"]].map(([Icon, title, body]) => {
            const I = Icon as typeof Users;
            return (
              <div key={title as string} className="glass rounded-3xl p-5 opacity-70">
                <I className="size-5 text-marigold" />
                <h3 className="mt-3 font-display font-bold">{title as string}</h3>
                <p className="mt-1 text-sm text-mist">{body as string}</p>
                <p className="mt-3 text-[11px] font-semibold tracking-wide text-mist uppercase">Being moved over from the first version</p>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
