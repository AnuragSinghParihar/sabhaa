"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { MEMBERS } from "@/lib/members";
import { Robot } from "./robot";

type Id = (typeof MEMBERS)[number]["id"];

/** A short, representative meeting that plays in the hero. It illustrates the workflow; it is not a customer's data. */
const SCRIPT: { from: Id; to: Id | "all"; phase: string; text: string }[] = [
  { from: "khoji", to: "all", phase: "PLAN", text: "A festival is 4 days away. Searches for your category are rising." },
  { from: "chanakya", to: "sutradhar", phase: "PLAN", text: "Plan: 7 posts, 3 of them Reels, one festival greeting." },
  { from: "sutradhar", to: "chanakya", phase: "PLAN", text: "Too much of one product. Swap Friday. Then it's locked." },
  { from: "kalam", to: "kosh", phase: "DRAFT", text: "Can I say “delivered in 24 hours”?" },
  { from: "kosh", to: "kalam", phase: "DRAFT", text: "Not confirmed on the website. Leave it out." },
  { from: "rangrez", to: "drishti", phase: "DRAFT", text: "Poster ready: one big number, one line, one button." },
  { from: "drishti", to: "rangrez", phase: "REVIEW", text: "Headline is cut off in the square size. Fix it." },
  { from: "kasauti", to: "kalam", phase: "REVIEW", text: "Hook 8, clarity 9, brand fit 8. It passes." },
  { from: "kavach", to: "sutradhar", phase: "REVIEW", text: "No banned claims. Terms line present. Cleared." },
  { from: "sutradhar", to: "doot", phase: "APPROVE", text: "Approved by the council. Send it to the owner." },
];

const R = 41;
const round = (n: number) => Math.round(n * 100) / 100;
const POS = Object.fromEntries(
  MEMBERS.map((m, i) => {
    const a = ((i * 360) / MEMBERS.length - 90) * (Math.PI / 180);
    return [m.id, { x: round(50 + R * Math.cos(a)), y: round(50 + R * Math.sin(a)) }];
  }),
) as Record<Id, { x: number; y: number }>;
const byId = Object.fromEntries(MEMBERS.map((m) => [m.id, m])) as Record<Id, (typeof MEMBERS)[number]>;

function useStep(ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SCRIPT.length), ms);
    return () => clearInterval(t);
  }, [ms]);
  return i;
}

/** The council in session: whoever speaks lights up and a beam travels to the member they are addressing. */
export function Council() {
  const i = useStep(3400);
  const beat = SCRIPT[i];
  const a = POS[beat.from];
  const b = beat.to === "all" ? { x: 50, y: 50 } : POS[beat.to];
  const c = { x: (a.x + b.x) / 2 + (50 - (a.x + b.x) / 2) * 0.55, y: (a.y + b.y) / 2 + (50 - (a.y + b.y) / 2) * 0.55 };
  const pts = Array.from({ length: 9 }, (_, k) => {
    const t = k / 8;
    return { x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y };
  });
  const color = byId[beat.from].color;

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,178,36,0.18),transparent_65%)] blur-xl" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {MEMBERS.map((m) => <line key={m.id} x1={POS[m.id].x} y1={POS[m.id].y} x2="50" y2="50" stroke="rgba(255,255,255,0.07)" strokeWidth="0.25" strokeDasharray="0.8 1.6" />)}
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.3" strokeDasharray="0.5 2.4">
            <animateTransform attributeName="transform" type="rotate" values="0 50 50;360 50 50" dur="80s" repeatCount="indefinite" />
          </circle>
          <circle cx="50" cy="50" r="23" fill="rgba(255,178,36,0.06)" stroke="rgba(255,178,36,0.35)" strokeWidth="0.35" />
          <AnimatePresence>
            <motion.g key={i} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <motion.path d={`M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`} fill="none" stroke={color} strokeWidth="0.7" strokeLinecap="round" initial={{ pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: 0.6 }} transition={{ duration: 0.7 }} />
              {[0, 0.2, 0.4].map((d) => (
                <motion.circle key={d} r="1.3" fill={color} initial={{ cx: a.x, cy: a.y, opacity: 0 }} animate={{ cx: pts.map((p) => p.x), cy: pts.map((p) => p.y), opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0] }} transition={{ duration: 1.1, delay: d, repeat: Infinity, repeatDelay: 0.5 }} />
              ))}
              {beat.to === "all" && <motion.circle cx="50" cy="50" fill="none" stroke={color} strokeWidth="0.5" initial={{ r: 16, opacity: 0.8 }} animate={{ r: 46, opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity }} />}
            </motion.g>
          </AnimatePresence>
        </svg>

        <div className="absolute top-1/2 left-1/2 flex size-[44%] -translate-1/2 flex-col items-center justify-center px-2 text-center">
          <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-marigold px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest text-ink">
            <span className="size-1.5 rounded-full bg-ink" /> {beat.phase}
          </span>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              <p className="text-[11px] font-semibold sm:text-xs">{byId[beat.from].name} <span className="text-mist">→</span> {beat.to === "all" ? "everyone" : byId[beat.to].name}</p>
              <p className="mt-1 line-clamp-3 text-[10.5px] leading-snug text-mist sm:text-[11.5px]">{beat.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {MEMBERS.map((m, k) => {
          const on = beat.from === m.id;
          const heard = beat.to === m.id;
          return (
            <div key={m.id} className="absolute -translate-1/2" style={{ left: `${POS[m.id].x}%`, top: `${POS[m.id].y}%` }}>
              <motion.div className="flex flex-col items-center" animate={{ scale: on ? 1.22 : 1, y: on ? [0, -3, 0] : 0, opacity: on || heard ? 1 : 0.62 }} transition={{ scale: { type: "spring", stiffness: 300, damping: 18 }, y: { duration: 1.1, repeat: on ? Infinity : 0 } }}>
                <span className={on ? "speaking rounded-[32%]" : "rounded-[32%]"} style={heard ? { boxShadow: `0 0 0 2px #0c0a1a, 0 0 0 4px ${m.color}` } : undefined}>
                  <span className="hidden sm:block"><Robot color={m.color} size={40} delay={k * 0.6} /></span>
                  <span className="sm:hidden"><Robot color={m.color} size={28} delay={k * 0.6} /></span>
                </span>
                <span className={`mt-1 rounded-full px-1.5 text-[9px] font-semibold sm:text-[10.5px] ${on ? "bg-cream text-ink" : "text-mist"}`}>{m.name}</span>
              </motion.div>
            </div>
          );
        })}
      </div>

      <Console step={i} />
    </div>
  );
}

/** The same meeting as a running log, so visitors can read what the council is doing. */
function Console({ step }: { step: number }) {
  const shown = SCRIPT.slice(Math.max(0, step - 4), step + 1);
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-ember" /><span className="size-2.5 rounded-full bg-marigold" /><span className="size-2.5 rounded-full bg-mint" />
        <span className="ml-2 font-mono text-[11px] text-mist">weekly-meeting · live</span>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-mint"><span className="size-1.5 animate-pulse rounded-full bg-mint" /> in session</span>
      </div>
      <ol className="flex h-[300px] flex-col justify-end gap-3 p-4">
        <AnimatePresence initial={false}>
          {shown.map((s, k) => {
            const m = byId[s.from];
            const last = k === shown.length - 1;
            return (
              <motion.li key={`${step}-${k}-${s.text}`} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: last ? 1 : 0.55, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="flex gap-3">
                <Robot color={m.color} size={30} />
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold">{m.name} <span className="font-normal text-mist">· {m.role}</span></p>
                  <p className="text-[13.5px] leading-snug text-cream/90">{s.text}{last && <span className="caret ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 bg-marigold" />}</p>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
      <div className="flex items-center gap-3 border-t border-line px-4 py-2.5 text-[11px] text-mist">
        {["PLAN", "DRAFT", "REVIEW", "APPROVE"].map((p) => (
          <span key={p} className={`rounded px-1.5 py-0.5 font-mono font-semibold tracking-wider ${SCRIPT[step].phase === p ? "bg-marigold text-ink" : "bg-white/5"}`}>{p}</span>
        ))}
        <span className="ml-auto hidden sm:inline">Example meeting</span>
      </div>
    </div>
  );
}

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
