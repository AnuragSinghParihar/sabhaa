/**
 * The Sabhaa mark: seats around a table, with one member speaking.
 * It is the product in one picture, and it works at 16px.
 */
export function Mark({ size = 32, tone = "light" }: { size?: number; tone?: "light" | "dark" }) {
  const seat = tone === "light" ? "#fff6e6" : "#0c0a1a";
  const seats = Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 - 90) * Math.PI) / 180;
    return { x: Math.round((32 + 21 * Math.cos(a)) * 100) / 100, y: Math.round((32 + 21 * Math.sin(a)) * 100) / 100, i };
  });
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Sabhaa">
      <circle cx="32" cy="32" r="9" fill="#ffb224" />
      {seats.map((s) =>
        s.i === 1 ? (
          <g key={s.i}>
            <circle cx={s.x} cy={s.y} r="7.5" fill="#ff6b4a" />
            <path d={`M${s.x - 4.5} ${s.y + 4} L32 32`} stroke="#ff6b4a" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <circle key={s.i} cx={s.x} cy={s.y} r="4.6" fill={seat} fillOpacity={s.i % 2 ? 1 : 0.55} />
        ),
      )}
    </svg>
  );
}

export function Logo({ size = 30, tone = "light", hindi = false }: { size?: number; tone?: "light" | "dark"; hindi?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={size} tone={tone} />
      <span className="font-display font-bold tracking-tight" style={{ fontSize: size * 0.8, color: tone === "light" ? "#fff6e6" : "#0c0a1a", lineHeight: 1 }}>
        sabh<span style={{ color: "#ffb224" }}>aa</span>
      </span>
      {hindi && <span lang="hi" className="font-bold" style={{ fontSize: size * 0.62, color: tone === "light" ? "rgb(255 246 230 / 0.5)" : "rgb(12 10 26 / 0.5)" }}>सभा</span>}
    </span>
  );
}
