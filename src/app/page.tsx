import { ArrowRight, BadgeCheck, CalendarCheck, Check, Eye, Globe, ShieldCheck, Sparkles, ThumbsUp } from "lucide-react";
import Link from "next/link";
import { Council, Reveal } from "@/components/council";
import { Robot } from "@/components/robot";
import { MEMBERS } from "@/lib/members";
import { Logo } from "@/components/logo";
import { PLANS } from "@/lib/plans";

const STEPS = [
  { icon: Globe, title: "Tell us who you are", body: "Add your company name, logo, website and social links. The council reads your website and builds your brand kit and rules." },
  { icon: Sparkles, title: "The council meets", body: "Twelve agents plan the week, write in your languages, design posters and Reels, then score and check every post. You can watch it happen." },
  { icon: ThumbsUp, title: "You approve, it posts", body: "Swipe to approve on your phone. Approved posts go out at the scheduled time. Reject one and the council learns why." },
];

const GATES = [
  { icon: ShieldCheck, title: "Rules check", body: "Banned claims, missing terms lines and unconfirmed prices are caught by code, not by hope." },
  { icon: Eye, title: "Layout check", body: "Every design is measured in three sizes. Overlapping or cut-off text never reaches you." },
  { icon: BadgeCheck, title: "Fact check", body: "Agents may only state facts found on your website or confirmed by you. No invented numbers." },
  { icon: CalendarCheck, title: "Your approval", body: "Nothing is published until you say yes, unless you turn on autopilot yourself." },
];

const FAQ = [
  ["Do I need to know marketing or design?", "No. You answer a few questions about your business once. After that you only approve or reject."],
  ["Which languages does it write in?", "English plus one regional language of your choice at launch, starting with Hindi. Captions are written naturally, not translated word for word."],
  ["Will it post without asking me?", "Not unless you switch on autopilot. By default every post waits for your approval."],
  ["What if my industry has advertising rules?", "You get a rules set for your industry, for example loans, clinics or education, and you can add your own banned words and required lines."],
  ["Can my team use it too?", "Yes. Invite team members as editors or viewers. Each company's data is kept separate from every other company's."],
];

export default function Landing() {
  return (
    <div className="relative overflow-x-clip">
      <div className="stars pointer-events-none fixed inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(139,123,255,0.22),transparent_70%)]" />

      <header className="sticky top-0 z-40 border-b border-line bg-ink/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
          <Link href="/" aria-label="Sabhaa home"><Logo /></Link>
          <div className="ml-auto hidden items-center gap-7 text-sm text-mist md:flex">
            <a href="#how" className="hover:text-cream">How it works</a>
            <a href="#council" className="hover:text-cream">The council</a>
            <a href="#pricing" className="hover:text-cream">Pricing</a>
          </div>
          <Link href="/login" className="ml-auto text-sm font-semibold text-cream/80 hover:text-cream md:ml-0">Log in</Link>
          <Link href="/signup" className="rounded-full bg-marigold px-4 py-2 text-sm font-bold text-ink transition-transform hover:scale-[1.03]">Start free</Link>
        </nav>
      </header>

      <main className="relative">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:pt-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1 text-xs font-semibold text-mist">
              <span className="size-1.5 animate-pulse rounded-full bg-mint" /> <span lang="hi">सभा</span> · a council of AI agents for your marketing
            </p>
            <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-extrabold text-balance sm:text-6xl">
              Your marketing council, <span className="text-glow">always in session.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-mist text-pretty sm:text-lg">
              Twelve AI agents plan your week, write in your language, design your posters and Reels, and check every post against your rules. You just approve.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/signup" className="inline-flex h-12 items-center gap-2 rounded-full bg-marigold px-6 font-bold text-ink shadow-[0_14px_40px_-12px_rgba(255,178,36,0.7)] transition-transform hover:scale-[1.03]">
                Set up your council <ArrowRight className="size-4" />
              </Link>
              <a href="#how" className="inline-flex h-12 items-center rounded-full border border-line px-6 font-semibold text-cream hover:bg-white/5">See how it works</a>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="mt-12"><Council /></Reveal>
        </section>

        {/* What it produces */}
        <div className="border-y border-line bg-white/[0.02] py-4">
          <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee flex shrink-0 gap-10 pr-10 text-sm font-semibold whitespace-nowrap text-mist">
              {[...Array(2)].flatMap((_, k) => ["Weekly content plan", "Captions in two languages", "Posters in three sizes", "12-second Reels", "Festival calendar", "Compliance check", "Layout check", "One-tap approval", "Scheduled posting", "Rejection memory"].map((t) => <span key={`${k}-${t}`} className="flex items-center gap-10">{t}<span className="size-1 rounded-full bg-marigold" /></span>))}
            </div>
          </div>
        </div>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <Reveal><p className="text-xs font-bold tracking-[0.18em] text-marigold uppercase">How it works</p><h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">Set it up once. Approve from your phone after that.</h2></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="glass relative overflow-hidden rounded-3xl p-6">
                <span className="absolute top-4 right-5 font-display text-6xl font-extrabold text-white/[0.06]">{i + 1}</span>
                <span className="grid size-11 place-items-center rounded-2xl bg-marigold/15 text-marigold"><s.icon className="size-5" /></span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Council */}
        <section id="council" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-10">
          <Reveal><p className="text-xs font-bold tracking-[0.18em] text-marigold uppercase">The council</p><h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">Twelve members. Each has one job and does it properly.</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {MEMBERS.map((m, i) => (
              <Reveal key={m.id} delay={(i % 4) * 0.06} className="glass group rounded-2xl p-4 transition-colors hover:border-white/25">
                <div className="flex items-center gap-3">
                  <span className="transition-transform group-hover:-translate-y-1 group-hover:rotate-3"><Robot color={m.color} size={40} delay={i * 0.5} /></span>
                  <div className="min-w-0"><p className="truncate font-display font-bold">{m.name}</p><p className="truncate text-xs" style={{ color: m.color }}>{m.role}</p></div>
                </div>
                <p className="mt-3 text-[13px] leading-snug text-mist">{m.does}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Gates */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="glass grid gap-8 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.18em] text-mint uppercase">Four gates</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Nothing goes out unless it passes.</h2>
              <p className="mt-4 text-sm leading-relaxed text-mist">AI that writes fast is easy. AI you can trust with your brand name is the hard part, so every post has to clear four gates before it can be published.</p>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {GATES.map((g, i) => (
                <Reveal key={g.title} delay={i * 0.08} className="rounded-2xl border border-line bg-ink-2 p-4">
                  <g.icon className="size-5 text-mint" />
                  <h3 className="mt-3 font-bold">{g.title}</h3>
                  <p className="mt-1 text-[13px] leading-snug text-mist">{g.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-10">
          <Reveal className="text-center"><p className="text-xs font-bold tracking-[0.18em] text-marigold uppercase">Pricing</p><h2 className="mt-2 text-3xl font-bold sm:text-4xl">Less than one freelancer&apos;s weekly fee.</h2><p className="mt-3 text-sm text-mist">Proposed launch prices, per month, before GST. Cancel any time.</p></Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className={`relative flex flex-col rounded-3xl p-6 ${"popular" in p ? "border-2 border-marigold bg-ink-3 shadow-[0_30px_80px_-40px_rgba(255,178,36,0.6)]" : "glass"}`}>
                {"popular" in p && <span className="absolute -top-3 left-6 rounded-full bg-marigold px-3 py-0.5 text-xs font-bold text-ink">Most chosen</span>}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-mist">{p.for}</p>
                <p className="mt-5 font-display text-4xl font-extrabold">₹{p.price.toLocaleString("en-IN")}<span className="text-sm font-medium text-mist"> / month</span></p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                  {p.features.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-mint" />{f}</li>)}
                </ul>
                <Link href={`/signup?plan=${p.id}`} className={`mt-6 inline-flex h-11 items-center justify-center rounded-full font-bold transition-transform hover:scale-[1.02] ${"popular" in p ? "bg-marigold text-ink" : "border border-line text-cream hover:bg-white/5"}`}>Start with {p.name}</Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-5 py-20">
          <Reveal><h2 className="text-center text-3xl font-bold">Questions people ask first</h2></Reveal>
          <div className="mt-8 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="glass group rounded-2xl px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-marigold transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-sm leading-relaxed text-mist">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#ffb224,#ff6b4a)] p-8 text-ink sm:p-12">
            <h2 className="max-w-xl text-3xl font-extrabold sm:text-4xl">Call your first council meeting today.</h2>
            <p className="mt-3 max-w-lg text-sm font-medium text-ink/75">It takes about five minutes to set up. Your council reads your website while you watch.</p>
            <Link href="/signup" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-bold text-cream transition-transform hover:scale-[1.03]">Set up your council <ArrowRight className="size-4" /></Link>
          </Reveal>
        </section>
      </main>

      <footer className="relative border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-mist sm:flex-row sm:items-center">
          <Logo size={24} hindi />
          <p className="sm:ml-auto">Made in Indore, India.</p>
          <p>© 2026 Sabhaa</p>
        </div>
      </footer>
    </div>
  );
}
