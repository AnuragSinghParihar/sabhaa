"use client";

import { motion, useScroll, useSpring } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** The marigold thread that runs down the page and is drawn as you scroll. */
export function Thread() {
  const { scrollYProgress } = useScroll();
  const drawn = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <svg className="pointer-events-none fixed top-0 left-4 z-30 hidden h-dvh w-10 2xl:left-10 xl:block" viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden>
      <path d="M20 0 C 36 120, 4 220, 20 340 S 36 560, 20 680 S 4 880, 20 1000" fill="none" stroke="rgba(23,19,14,0.1)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <motion.path d="M20 0 C 36 120, 4 220, 20 340 S 36 560, 20 680 S 4 880, 20 1000" fill="none" stroke="#f5a300" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: drawn }} />
    </svg>
  );
}

export function Rise({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/** Headline whose words rise out of a mask one after another, then a hand-drawn stroke underlines the last phrase. */
export function Headline({ lead, mark }: { lead: string; mark: string }) {
  const words = lead.split(" ");
  return (
    <h1 className="text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[5.4rem]">
      {words.map((w, i) => (
        <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: EASE }}>{w}</motion.span>
        </span>
      ))}
      <span className="relative inline-block whitespace-nowrap">
        <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block italic" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + words.length * 0.07, ease: EASE }}>{mark}</motion.span>
        </span>
        <svg className="absolute -bottom-[0.12em] left-0 w-full" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden>
          <motion.path d="M3 12 C 60 2, 110 16, 160 8 S 250 4, 297 11" fill="none" stroke="#f5a300" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 1, ease: EASE }} />
        </svg>
      </span>
    </h1>
  );
}

/** A rubber stamp that lands when it scrolls into view. */
export function Stamp({ children, delay = 0, tilt = -7 }: { children: React.ReactNode; delay?: number; tilt?: number }) {
  return (
    <motion.span
      className="inline-block rounded-md border-[3px] border-double border-marigold px-3 py-1 font-mono text-xs font-bold tracking-[0.2em] text-marigold uppercase"
      initial={{ opacity: 0, scale: 2.2, rotate: tilt - 14 }}
      whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 420, damping: 16, delay }}
    >
      {children}
    </motion.span>
  );
}

const WEEK = [
  { day: "Mon", items: [["Poster", "#2a2877"]] },
  { day: "Tue", items: [["Reel", "#d2452a"], ["LinkedIn", "#0e6f8f"]] },
  { day: "Wed", items: [["Carousel", "#6b3fa0"]] },
  { day: "Thu", items: [["Poster", "#2a2877"], ["Reel", "#d2452a"]] },
  { day: "Fri", items: [["Poster", "#2a2877"]] },
  { day: "Sat", items: [["LinkedIn", "#0e6f8f"], ["Reel", "#d2452a"]] },
  { day: "Sun", items: [["Greeting", "#1d7a58"]] },
] as const;

/** One planned week filling up, post by post. An illustration of the calendar, not real data. */
export function Week() {
  let n = 0;
  return (
    <div className="grid grid-cols-7 border-t border-l border-line">
      {WEEK.map((d) => (
        <div key={d.day} className="min-h-[150px] border-r border-b border-line p-2 sm:p-3">
          <p className="eyebrow">{d.day}</p>
          <div className="mt-2 space-y-1.5">
            {d.items.map(([label, color]) => {
              const delay = 0.15 + n++ * 0.12;
              return (
                <motion.div
                  key={label}
                  className="rounded-sm px-1.5 py-1.5 text-[10px] font-semibold text-white sm:px-2 sm:text-xs"
                  style={{ background: color }}
                  initial={{ opacity: 0, y: -26, rotate: -6 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 17, delay }}
                >
                  {label}
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/** A line of text that gets crossed out by a marigold stroke when it scrolls into view. */
export function Strike({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden
        className="absolute top-[54%] -right-1 -left-1 h-[3px] origin-left rounded-full bg-marigold"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-90px" }}
        transition={{ duration: 0.55, delay, ease: EASE }}
      />
    </span>
  );
}

/** A tick that draws itself. */
export function Tick({ delay = 0 }: { delay?: number }) {
  return (
    <svg viewBox="0 0 24 24" className="mt-1 size-5 shrink-0" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#1d7a58" />
      <motion.path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-90px" }} transition={{ duration: 0.4, delay, ease: EASE }} />
    </svg>
  );
}
