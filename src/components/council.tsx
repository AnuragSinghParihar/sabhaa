"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { MEMBER, MEMBERS, type MemberId } from "@/lib/members";
import { Seal } from "./robot";

/** A short, representative meeting. It shows how the council works; it is not a customer's data. */
const SCRIPT: { from: MemberId; to: MemberId | "all"; stage: string; text: string }[] = [
  { from: "khoji", to: "all", stage: "Plan", text: "A festival is four days away. Searches in your category are rising." },
  { from: "chanakya", to: "sutradhar", stage: "Plan", text: "Seven posts this week. Three are Reels, one is a festival greeting." },
  { from: "sutradhar", to: "chanakya", stage: "Plan", text: "Too much of one product. Change Friday, then the plan is locked." },
  { from: "kalam", to: "kosh", stage: "Draft", text: "May I write “delivered in 24 hours”?" },
  { from: "kosh", to: "kalam", stage: "Draft", text: "It is not confirmed on the website. Leave it out." },
  { from: "rangrez", to: "drishti", stage: "Draft", text: "Poster is ready: one number, one line, one button." },
  { from: "drishti", to: "rangrez", stage: "Review", text: "The headline is cut off in the square size. Please fix it." },
  { from: "kasauti", to: "kalam", stage: "Review", text: "Hook 8, clarity 9, brand fit 8. It passes." },
  { from: "kavach", to: "sutradhar", stage: "Review", text: "No banned claims. Terms line is present. Cleared." },
  { from: "sutradhar", to: "doot", stage: "Approve", text: "Approved by the council. Send it to the owner." },
];
const STAGES = ["Plan", "Draft", "Review", "Approve"];

const R = 40;
const round = (n: number) => Math.round(n * 100) / 100;
const POS = Object.fromEntries(
  MEMBERS.map((m, i) => {
    const a = ((i * 360) / MEMBERS.length - 90) * (Math.PI / 180);
    return [m.id, { x: round(50 + R * Math.cos(a)), y: round(50 + R * Math.sin(a)) }];
  }),
) as Record<MemberId, { x: number; y: number }>;

function useStep(ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SCRIPT.length), ms);
    return () => clearInterval(t);
  }, [ms]);
  return i;
}

/** The council table seen from above. A marigold thread runs from whoever is speaking to whoever they address. */
export function Council() {
  const i = useStep(3600);
  const beat = SCRIPT[i];
  const a = POS[beat.from];
  const b = beat.to === "all" ? { x: 50, y: 50 } : POS[beat.to];
  // the thread sags towards the middle of the table, like a string laid across it
  const c = { x: (a.x + b.x) / 2 + (50 - (a.x + b.x) / 2) * 0.6, y: (a.y + b.y) / 2 + (50 - (a.y + b.y) / 2) * 0.6 };

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <div className="relative mx-auto aspect-square w-full max-w-[540px]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          {/* the table */}
          <circle cx="50" cy="50" r="31" fill="#17130e" />
          <circle cx="50" cy="50" r="28.5" fill="none" stroke="#f5a300" strokeOpacity="0.5" strokeWidth="0.25" strokeDasharray="0.6 1.6" className="turn" />
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(23,19,14,0.16)" strokeWidth="0.25" />
          {MEMBERS.map((m) => <line key={m.id} x1={POS[m.id].x} y1={POS[m.id].y} x2={50 + (POS[m.id].x - 50) * 0.78} y2={50 + (POS[m.id].y - 50) * 0.78} stroke="rgba(23,19,14,0.2)" strokeWidth="0.25" />)}
          <AnimatePresence>
            <motion.path
              key={i}
              d={`M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`}
              fill="none"
              stroke="#f5a300"
              strokeWidth="0.9"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1 }}
              exit={{ opacity: 0 }}
              transition={{ pathLength: { duration: 0.9, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.4 } }}
            />
          </AnimatePresence>
          <motion.circle key={`knot-${i}`} r="1.5" fill="#d2452a" initial={{ cx: a.x, cy: a.y, scale: 0 }} animate={{ cx: b.x, cy: b.y, scale: 1 }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }} />
        </svg>

        {/* what is being said, written on the table */}
        <div className="absolute top-1/2 left-1/2 flex size-[52%] -translate-1/2 flex-col items-center justify-center px-3 text-center text-paper">
          <p className="font-mono text-[9px] tracking-[0.2em] text-marigold uppercase sm:text-[10px]">{beat.stage}</p>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
              <p className="mt-1.5 font-display text-[13px] leading-snug italic sm:text-[17px]">“{beat.text}”</p>
              <p className="mt-2 text-[10px] text-paper/60 sm:text-xs">{MEMBER[beat.from].name} to {beat.to === "all" ? "the council" : MEMBER[beat.to].name}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {MEMBERS.map((m) => {
          const on = beat.from === m.id;
          const heard = beat.to === m.id;
          return (
            <div key={m.id} className="absolute -translate-1/2" style={{ left: `${POS[m.id].x}%`, top: `${POS[m.id].y}%` }}>
              <motion.div className="flex flex-col items-center" animate={{ scale: on ? 1.25 : heard ? 1.1 : 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                <span className="hidden sm:block"><Seal who={m.id} size={50} active={on} /></span>
                <span className="sm:hidden"><Seal who={m.id} size={34} active={on} /></span>
                <span className={`mt-1 text-[9px] font-semibold sm:text-[11px] ${on ? "text-ink" : "text-soft"}`}>{m.name}</span>
              </motion.div>
            </div>
          );
        })}
      </div>

      <Minutes step={i} />
    </div>
  );
}

/** The same meeting kept as written minutes, the way a real council would record it. */
function Minutes({ step }: { step: number }) {
  const shown = SCRIPT.slice(Math.max(0, step - 3), step + 1);
  return (
    <div className="relative">
      <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-sm border border-line bg-paper-2" />
      <div className="relative rounded-sm border border-line bg-[#fdfaf3] p-6 shadow-[0_24px_50px_-30px_rgba(23,19,14,0.45)] sm:p-7">
        <div className="flex items-baseline justify-between border-b border-ink pb-3">
          <p className="font-display text-xl italic">Minutes of the meeting</p>
          <p className="overline">Example</p>
        </div>
        <ol className="flex h-[292px] flex-col justify-end gap-4 pt-4">
          <AnimatePresence initial={false}>
            {shown.map((s, k) => {
              const m = MEMBER[s.from];
              const last = k === shown.length - 1;
              return (
                <motion.li key={`${step - (shown.length - 1 - k)}`} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: last ? 1 : 0.5, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="grid grid-cols-[auto_1fr] gap-3">
                  <Seal who={m.id} size={34} active={last} />
                  <div>
                    <p className="text-[12.5px]"><span className="font-semibold">{m.name}</span> <span className="text-soft">· {m.role}</span></p>
                    <p className="font-display text-[15px] leading-snug">{s.text}{last && <span className="caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-ink" />}</p>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
        <div className="mt-4 flex gap-1.5 border-t border-line pt-4">
          {STAGES.map((p) => {
            const now = SCRIPT[step].stage === p;
            const done = STAGES.indexOf(p) < STAGES.indexOf(SCRIPT[step].stage);
            return (
              <span key={p} className={`flex-1 border-t-2 pt-1.5 font-mono text-[10px] tracking-widest uppercase transition-colors ${now ? "border-marigold text-ink" : done ? "border-ink text-soft" : "border-line text-soft/60"}`}>{p}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
