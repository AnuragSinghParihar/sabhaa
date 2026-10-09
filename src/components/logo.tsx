/**
 * The Sabhaa mark: seats around a table, joined to the speaker by a thread.
 * Drawn as plain shapes so it stays crisp from a browser tab to a billboard.
 */
export function Mark({ size = 32, tone = "dark" }: { size?: number; tone?: "light" | "dark" }) {
  const ink = tone === "dark" ? "#17130e" : "#f7f1e5";
  const seats = Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 - 90) * Math.PI) / 180;
    return { x: Math.round((32 + 22 * Math.cos(a)) * 100) / 100, y: Math.round((32 + 22 * Math.sin(a)) * 100) / 100, i };
  });
  const speaker = seats[1];
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Sabhaa">
      <circle cx="32" cy="32" r="22" stroke={ink} strokeOpacity="0.22" strokeWidth="1.5" />
      <path d={`M${speaker.x} ${speaker.y} Q 30 22 32 32`} stroke="#f5a300" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="32" r="6.5" fill="#f5a300" />
      {seats.map((s) => <circle key={s.i} cx={s.x} cy={s.y} r={s.i === 1 ? 6.5 : 4.2} fill={s.i === 1 ? "#d2452a" : ink} />)}
    </svg>
  );
}

export function Logo({ size = 30, tone = "dark", hindi = false }: { size?: number; tone?: "light" | "dark"; hindi?: boolean }) {
  const ink = tone === "dark" ? "#17130e" : "#f7f1e5";
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={size} tone={tone} />
      <span className="font-display" style={{ fontSize: size * 0.9, color: ink, lineHeight: 1, fontWeight: 600, letterSpacing: "-0.03em" }}>
        sabhaa
      </span>
      {hindi && <span lang="hi" style={{ fontSize: size * 0.72, color: ink, opacity: 0.45, lineHeight: 1 }}>सभा</span>}
    </span>
  );
}
