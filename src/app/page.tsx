import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Council } from "@/components/council";
import { Headline, Rise, Stamp, Strike, Thread, Tick, Week } from "@/components/landing-motion";
import { Logo } from "@/components/logo";
import { Seal } from "@/components/robot";
import { MEMBERS } from "@/lib/members";
import { PLANS } from "@/lib/plans";

const loop = { repeatCount: "indefinite" as const };

/** Step 1: a website being read, colours lifted out of it. */
function ReadVignette() {
  return (
    <svg viewBox="0 0 220 130" className="w-full" aria-hidden>
      <rect x="10" y="10" width="130" height="110" rx="4" fill="#fdfaf3" stroke="#17130e" strokeWidth="1.5" />
      <path d="M10 26 H140" stroke="#17130e" strokeWidth="1.5" />
      {[40, 54, 68, 82, 96].map((y, i) => <rect key={y} x="22" y={y} width={[96, 70, 88, 54, 78][i]} height="5" rx="2.5" fill="rgba(23,19,14,0.18)" />)}
      <rect x="10" y="30" width="130" height="14" fill="#f5a300" opacity="0.35"><animate attributeName="y" values="28;104;28" dur="3.2s" {...loop} /></rect>
      {["#2a2877", "#d2452a", "#1d7a58"].map((c, i) => (
        <rect key={c} x="160" y={22 + i * 34} width="46" height="24" rx="3" fill={c}>
          <animate attributeName="opacity" values="0;0;1;1;0" keyTimes={`0;${0.15 + i * 0.2};${0.2 + i * 0.2};0.92;1`} dur="6s" {...loop} />
          <animate attributeName="x" values="140;140;160;160;160" keyTimes={`0;${0.15 + i * 0.2};${0.2 + i * 0.2};0.92;1`} dur="6s" {...loop} />
        </rect>
      ))}
    </svg>
  );
}

/** Step 2: three members passing the thread between them. */
function MeetVignette() {
  const pts = [[50, 96], [110, 30], [170, 96]];
  const seg = (a: number[], b: number[]) => `M${a[0]} ${a[1]} Q 110 78 ${b[0]} ${b[1]}`;
  return (
    <svg viewBox="0 0 220 130" className="w-full" aria-hidden>
      <ellipse cx="110" cy="80" rx="74" ry="34" fill="#17130e" />
      {[[0, 1], [1, 2], [2, 0]].map(([a, b], i) => (
        <path key={i} d={seg(pts[a], pts[b])} fill="none" stroke="#f5a300" strokeWidth="2.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1">
          <animate attributeName="stroke-dashoffset" values="1;1;0;0;1" keyTimes={`0;${i * 0.3};${i * 0.3 + 0.22};0.94;1`} dur="6s" {...loop} />
        </path>
      ))}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" fill="#fdfaf3" stroke={["#2a2877", "#d2452a", "#1d7a58"][i]} strokeWidth="2" />
          <circle cx={x} cy={y} r="17" fill={["#2a2877", "#d2452a", "#1d7a58"][i]}>
            <animate attributeName="opacity" values="0;0;1;0;0" keyTimes={`0;${i * 0.3};${i * 0.3 + 0.05};${i * 0.3 + 0.3};1`} dur="6s" {...loop} />
          </circle>
          <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-tiro), serif" fontSize="13" fill="#17130e">{["चा", "सू", "क"][i]}</text>
        </g>
      ))}
    </svg>
  );
}

/** Step 3: a post swiped to the right on a phone, and approved. */
function ApproveVignette() {
  return (
    <svg viewBox="0 0 220 130" className="w-full" aria-hidden>
      <rect x="72" y="6" width="76" height="118" rx="12" fill="#17130e" />
      <rect x="78" y="14" width="64" height="102" rx="7" fill="#fdfaf3" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;70 -6;70 -6;0 0" keyTimes="0;0.35;0.55;0.9;1" dur="5s" {...loop} />
        <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.4;0.55;0.92;1" dur="5s" {...loop} />
        <rect x="84" y="22" width="52" height="64" rx="4" fill="#2a2877" />
        <rect x="90" y="32" width="30" height="5" rx="2.5" fill="#f5a300" />
        <rect x="90" y="44" width="40" height="7" rx="3.5" fill="#fff" />
        <rect x="90" y="56" width="28" height="7" rx="3.5" fill="#fff" />
        <rect x="90" y="72" width="26" height="8" rx="4" fill="#d2452a" />
      </g>
      <g opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.5;0.58;0.9;1" dur="5s" {...loop} />
        <circle cx="110" cy="54" r="19" fill="#1d7a58" />
        <path d="M101 54 l6.5 6.5 L120 47" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="92" y="96" width="36" height="10" rx="5" fill="#f5a300" />
    </svg>
  );
}

const STEPS = [
  { title: "Tell the council who you are", body: "Add your company name, logo, website and social links. The council reads your website and prepares your brand kit and your industry's rules.", art: ReadVignette },
  { title: "The council meets", body: "Twelve members plan the week, write in your languages, design posters and Reels, then score and check every post. You can read the minutes as it happens.", art: MeetVignette },
  { title: "You approve, it goes out", body: "Swipe to approve on your phone. Approved posts are published at the scheduled time. Reject one and the council remembers why.", art: ApproveVignette },
];

const NO_LONGER = ["A social media manager", "A graphic designer", "A copywriter in two languages", "A video editor for Reels", "An agency retainer", "Reminders to post something"];
const INSTEAD = [
  ["No team to hire", "The council plans, writes, designs and checks. You don't recruit, train or manage anyone."],
  ["No design skills needed", "Posters and Reels come out in your colours, with your logo, in three sizes."],
  ["Posts go out every week", "Even in your busiest season, the week is planned and waiting for your approval."],
  ["Your customers' language", "English plus an Indian language, written the way people actually speak."],
  ["You stay in charge", "Nothing is published without your yes. Approve or reject from your phone."],
  ["It learns your taste", "Reject a post with a reason and the council remembers it for next time."],
];

const GATES = [
  ["Rules", "Banned claims, missing terms lines and unconfirmed prices are caught by code."],
  ["Layout", "Every design is measured in three sizes. Overlapping or cut-off text never reaches you."],
  ["Facts", "Members may only state what is on your website or what you confirmed. No invented numbers."],
  ["You", "Nothing is published until you say yes, unless you turn on autopilot yourself."],
];

const FAQ = [
  ["Do I need to know marketing or design?", "No. You answer a few questions about your business once. After that you only approve or reject."],
  ["Which languages does it write in?", "English plus one Indian language of your choice at launch, starting with Hindi. Captions are written naturally, not translated word for word."],
  ["Will it post without asking me?", "Not unless you switch on autopilot. By default every post waits for your approval."],
  ["What if my industry has advertising rules?", "You start with a rules set for your industry, for example loans, clinics or education, and you can add your own banned phrases and required lines."],
  ["Can my team use it too?", "Yes. Invite people as editors or viewers. Each company's data is kept apart from every other company's."],
];

export default function Landing() {
  return (
    <div className="relative overflow-x-clip">
      <Thread />

      <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center gap-7 px-5">
          <Link href="/" aria-label="Sabhaa home"><Logo hindi /></Link>
          <div className="ml-auto hidden items-center gap-7 text-sm md:flex">
            {[["#how", "How it works"], ["#council", "The council"], ["#pricing", "Pricing"]].map(([h, l]) => (
              <a key={h} href={h} className="group relative py-1">{l}<span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" /></a>
            ))}
          </div>
          <Link href="/login" className="ml-auto text-sm font-semibold md:ml-0">Log in</Link>
          <Link href="/signup" className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-paper">Start <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-14 sm:pt-20">
          <Rise><p className="eyebrow"><span lang="hi" className="mr-2 text-sm tracking-normal normal-case">सभा</span>noun · a council that meets to decide</p></Rise>
          <div className="mt-5 max-w-4xl"><Headline lead="Your marketing council is" mark="in session." /></div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <Rise delay={0.5}>
              <p className="max-w-xl text-lg leading-relaxed text-soft">Twelve AI members plan your week, write in your language, design your posters and Reels, and check every post against your rules. You approve from your phone.</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/signup" className="group inline-flex h-13 items-center gap-2 rounded-full bg-marigold px-7 py-3.5 font-semibold text-ink transition-shadow hover:shadow-[6px_6px_0_#17130e]">
                  Set up your council <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href="#how" className="inline-flex items-center gap-1 px-2 py-3 font-semibold underline decoration-line decoration-2 underline-offset-8 hover:decoration-ink">See how it works</a>
              </div>
            </Rise>
            <Rise delay={0.65}>
              <dl className="grid grid-cols-3 border-t border-ink">
                {[["12", "members, each with one job"], ["4", "checks before anything is published"], ["3", "sizes for every design"]].map(([n, l]) => (
                  <div key={l} className="border-r border-line py-4 pr-3 pl-3 first:pl-0 last:border-r-0">
                    <dt className="font-display text-4xl">{n}</dt>
                    <dd className="mt-1 text-xs leading-snug text-soft">{l}</dd>
                  </div>
                ))}
              </dl>
            </Rise>
          </div>
          <Rise delay={0.2} className="mt-16"><Council /></Rise>
        </section>

        {/* Moving band */}
        <div className="mt-20 -rotate-1 border-y border-ink bg-marigold py-3">
          <div className="flex overflow-hidden">
            <div className="marquee flex shrink-0 gap-8 pr-8 font-display text-3xl whitespace-nowrap italic sm:text-4xl">
              {[...Array(2)].flatMap((_, k) => ["plan", "write", "design", "measure", "score", "check", "approve", "publish"].map((t) => <span key={`${k}-${t}`} className="flex items-center gap-8">{t}<span className="size-2 rounded-full bg-ink" /></span>))}
            </div>
          </div>
        </div>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
          <Rise><p className="eyebrow">How it works</p><h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Set it up once. <span className="italic">Approve</span> from your phone after that.</h2></Rise>
          <ol className="mt-12 border-t border-ink">
            {STEPS.map((s, i) => (
              <Rise key={s.title} delay={0.05}>
                <li className="group grid items-center gap-6 border-b border-line py-8 md:grid-cols-[90px_1fr_240px]">
                  <span className="font-display text-6xl text-soft/40 transition-colors group-hover:text-marigold">0{i + 1}</span>
                  <div><h3 className="text-2xl">{s.title}</h3><p className="mt-2 max-w-lg leading-relaxed text-soft">{s.body}</p></div>
                  <div className="mx-auto w-full max-w-[240px]"><s.art /></div>
                </li>
              </Rise>
            ))}
          </ol>
        </section>

        {/* Benefits */}
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <Rise><p className="eyebrow">Why Sabhaa</p><h2 className="mt-3 max-w-3xl text-4xl sm:text-5xl">A marketing department, <span className="italic">without the department.</span></h2></Rise>
          <div className="mt-12 grid gap-10 border-t border-ink pt-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">What you no longer need</p>
              <ul className="mt-5 space-y-3 font-display text-2xl text-soft sm:text-3xl">
                {NO_LONGER.map((t, i) => <li key={t}><Strike delay={0.1 + i * 0.12}>{t}</Strike></li>)}
              </ul>
            </div>
            <div>
              <p className="eyebrow">What you get instead</p>
              <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {INSTEAD.map(([t, b], i) => (
                  <Rise key={t} delay={0.05 + (i % 2) * 0.08}>
                    <li className="flex gap-3">
                      <Tick delay={0.2 + i * 0.1} />
                      <div><h3 className="font-sans text-base font-semibold tracking-normal">{t}</h3><p className="mt-1 text-sm leading-relaxed text-soft">{b}</p></div>
                    </li>
                  </Rise>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Roll call */}
        <section id="council" className="scroll-mt-20 border-y border-line bg-paper-2 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Rise><p className="eyebrow">Roll call</p><h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Twelve members. <span className="italic">One job each.</span></h2></Rise>
            <ul className="mt-12 grid gap-x-12 border-t border-ink md:grid-cols-2">
              {MEMBERS.map((m, i) => (
                <Rise key={m.id} delay={(i % 2) * 0.06}>
                  <li className="group flex items-center gap-4 border-b border-line py-4 transition-[padding] duration-300 hover:pl-3">
                    <span className="transition-transform duration-500 group-hover:rotate-[20deg]"><Seal who={m.id} size={52} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-baseline gap-2"><span className="font-display text-xl">{m.name}</span><span className="eyebrow">{m.role}</span></p>
                      <p className="text-sm text-soft">{m.does}</p>
                    </div>
                    <span className="font-mono text-xs text-soft/60">{String(i + 1).padStart(2, "0")}</span>
                  </li>
                </Rise>
              ))}
            </ul>
          </div>
        </section>

        {/* Gates */}
        <section className="bg-ink py-24 text-paper">
          <div className="mx-auto max-w-6xl px-5">
            <Rise><p className="eyebrow text-paper/50!">Four checks</p><h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Nothing goes out unless it <span className="text-marigold italic">passes.</span></h2>
              <p className="mt-4 max-w-xl text-paper/65">Writing quickly is the easy part. Being trusted with your name is the hard part, so every post is stamped four times before it can be published.</p></Rise>
            <div className="mt-12 grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
              {GATES.map(([t, b], i) => (
                <div key={t} className="bg-ink p-6">
                  <Stamp delay={i * 0.18} tilt={i % 2 ? 5 : -7}>{t} ✓</Stamp>
                  <p className="mt-6 text-sm leading-relaxed text-paper/70">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* A week */}
        <section className="mx-auto max-w-6xl px-5 py-24">
          <Rise><p className="eyebrow">A week with Sabhaa</p><h2 className="mt-3 max-w-2xl text-4xl sm:text-5xl">Monday&apos;s meeting fills <span className="italic">the whole week.</span></h2></Rise>
          <Rise delay={0.1} className="mt-10"><Week /></Rise>
          <p className="mt-3 text-xs text-soft">Illustration of a planned week.</p>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-20 border-t border-line bg-paper-2 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Rise><p className="eyebrow">Pricing</p><h2 className="mt-3 text-4xl sm:text-5xl">Simple, <span className="italic">monthly.</span></h2><p className="mt-3 text-sm text-soft">Proposed launch prices, per month, before GST.</p></Rise>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {PLANS.map((p, i) => {
                const hot = "popular" in p;
                return (
                  <Rise key={p.id} delay={i * 0.08}>
                    <div className={`group flex h-full flex-col rounded-sm border p-7 transition-transform duration-300 hover:-translate-y-1.5 ${hot ? "border-ink bg-ink text-paper shadow-[8px_8px_0_#f5a300]" : "border-line bg-[#fdfaf3]"}`}>
                      <div className="flex items-baseline justify-between"><h3 className="text-2xl">{p.name}</h3>{hot && <span className="font-mono text-[10px] tracking-[0.18em] text-marigold uppercase">Most chosen</span>}</div>
                      <p className={`mt-1 text-sm ${hot ? "text-paper/60" : "text-soft"}`}>{p.for}</p>
                      <p className="mt-6 font-display text-5xl">₹{p.price.toLocaleString("en-IN")}<span className={`font-sans text-sm ${hot ? "text-paper/60" : "text-soft"}`}> / month</span></p>
                      <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-5 text-sm ${hot ? "border-paper/20" : "border-line"}`}>
                        {p.features.map((f) => <li key={f} className="flex gap-2.5"><Check className={`mt-0.5 size-4 shrink-0 ${hot ? "text-marigold" : "text-leaf"}`} />{f}</li>)}
                      </ul>
                      <Link href={`/signup?plan=${p.id}`} className={`mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full font-semibold ${hot ? "bg-marigold text-ink" : "border border-ink hover:bg-ink hover:text-paper"} transition-colors`}>Choose {p.name}</Link>
                    </div>
                  </Rise>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-5 py-24">
          <Rise><h2 className="text-4xl sm:text-5xl">Questions people <span className="italic">ask first</span></h2></Rise>
          <div className="mt-8 border-t border-ink">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">{q}<span className="grid size-7 shrink-0 place-items-center rounded-full border border-ink text-lg leading-none transition-transform duration-300 group-open:rotate-45 group-open:bg-marigold">+</span></summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-soft">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <Rise>
            <div className="relative overflow-hidden rounded-sm bg-marigold p-9 sm:p-14">
              <svg className="absolute -top-16 -right-16 size-72 opacity-25" viewBox="0 0 100 100" aria-hidden><circle cx="50" cy="50" r="46" fill="none" stroke="#17130e" strokeWidth="0.6" strokeDasharray="1 3" className="turn" /><circle cx="50" cy="50" r="34" fill="none" stroke="#17130e" strokeWidth="0.6" /></svg>
              <h2 className="relative max-w-2xl text-4xl sm:text-6xl">Call your first meeting <span className="italic">today.</span></h2>
              <p className="relative mt-4 max-w-lg text-ink/75">Set-up takes about five minutes. Your council reads your website while you watch.</p>
              <Link href="/signup" className="group relative mt-8 inline-flex h-13 items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-paper">Set up your council <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </Rise>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 pt-16">
          <div className="grid gap-10 border-b border-paper/15 pb-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.9fr]">
            <div>
              <Logo tone="light" size={34} hindi />
              <p className="mt-5 max-w-xs font-display text-2xl leading-snug italic text-paper/80">A marketing department, without the department.</p>
            </div>
            <nav aria-label="Product">
              <p className="font-mono text-[11px] tracking-[0.16em] text-paper/45 uppercase">Product</p>
              <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
                {[["#how", "How it works"], ["#council", "The council"], ["#pricing", "Pricing"]].map(([h, l]) => <li key={h}><a href={h} className="transition-colors hover:text-marigold">{l}</a></li>)}
              </ul>
            </nav>
            <nav aria-label="Account">
              <p className="font-mono text-[11px] tracking-[0.16em] text-paper/45 uppercase">Account</p>
              <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
                <li><Link href="/login" className="transition-colors hover:text-marigold">Log in</Link></li>
                <li><Link href="/signup" className="transition-colors hover:text-marigold">Create an account</Link></li>
              </ul>
            </nav>
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-paper/45 uppercase">Start</p>
              <p className="mt-4 text-sm text-paper/75">Set-up takes about five minutes.</p>
              <Link href="/signup" className="group mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-marigold px-5 text-sm font-semibold text-ink">Set up your council <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 py-6 text-xs text-paper/50">
            <span>© 2026 Sabhaa. All rights reserved.</span>
            <span lang="hi" className="text-sm">सभा · जहाँ फ़ैसले मिलकर होते हैं</span>
          </div>
        </div>
        {/* the wordmark, with the thread running under it to its knot */}
        <div aria-hidden className="relative mx-auto max-w-6xl px-5 pb-10 select-none">
          <p className="text-center font-display text-[19vw] leading-[0.82] tracking-tighter text-paper/[0.09] lg:text-[15.5rem]">sabhaa</p>
          <svg className="absolute inset-x-5 bottom-6 h-8 w-[calc(100%-2.5rem)]" viewBox="0 0 1000 30" preserveAspectRatio="none">
            <path d="M0 18 C 160 2, 300 30, 480 14 S 800 4, 985 16" fill="none" stroke="#f5a300" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <circle cx="988" cy="16" r="6" fill="#d2452a" />
          </svg>
        </div>
      </footer>
    </div>
  );
}
