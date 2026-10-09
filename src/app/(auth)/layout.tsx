import Link from "next/link";
import { Robot } from "@/components/robot";
import { Logo } from "@/components/logo";

const LINES = [
  { color: "#4fe0b0", name: "Khoji", text: "Reading your website…" },
  { color: "#38bdf8", name: "Kosh", text: "Found 14 facts I can stand behind." },
  { color: "#fb923c", name: "Rangrez", text: "Your colours are saved. I'll design in them." },
  { color: "#ffb224", name: "Sutradhar", text: "Council is ready. First meeting on your word." },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-dvh lg:grid-cols-2">
      <div className="stars pointer-events-none fixed inset-0 opacity-60" />
      <div className="relative flex flex-col px-5 py-6 sm:px-10">
        <Link href="/" aria-label="Sabhaa home"><Logo /></Link>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">{children}</div>
      </div>
      <aside className="relative hidden overflow-hidden border-l border-line bg-ink-2 lg:flex lg:flex-col lg:justify-center lg:px-14">
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_70%_20%,rgba(255,178,36,0.16),transparent_70%)]" />
        <p className="relative text-xs font-bold tracking-[0.18em] text-marigold uppercase">What happens after you sign up</p>
        <ol className="relative mt-6 space-y-4">
          {LINES.map((l, i) => (
            <li key={l.name} className="glass flex items-center gap-3 rounded-2xl p-4" style={{ marginLeft: i * 18 }}>
              <Robot color={l.color} size={36} delay={i * 0.7} />
              <p className="text-sm"><span className="font-semibold">{l.name}</span> <span className="text-mist">{l.text}</span></p>
            </li>
          ))}
        </ol>
        <p className="relative mt-8 max-w-sm text-sm text-mist">Illustration of the set-up steps. Your own council reads your real website in the next screen.</p>
      </aside>
    </div>
  );
}
