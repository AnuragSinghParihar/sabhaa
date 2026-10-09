import { MEMBER, MEMBERS, type MemberId } from "@/lib/members";

/**
 * A council member's seal: a stamped disc carrying the first syllable of the
 * member's name. When `active`, the seal fills with the member's colour and
 * its outer ring turns, the way a wax seal catches the light.
 */
export function Seal({ who, size = 44, active = false }: { who: MemberId | string; size?: number; active?: boolean }) {
  const m = MEMBER[who as MemberId] ?? MEMBERS.find((x) => x.name.toLowerCase() === String(who).toLowerCase()) ?? MEMBERS[0];
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden className="block shrink-0 overflow-visible">
      <circle cx="24" cy="24" r="23" fill="none" stroke={m.color} strokeWidth="1" strokeDasharray="1.2 3" className={active ? "turn-fast" : "turn"} />
      <circle cx="24" cy="24" r="19.5" fill={active ? m.color : "#fbf7ee"} stroke={m.color} strokeWidth="1.6" style={{ transition: "fill 0.35s" }} />
      <circle cx="24" cy="24" r="15.5" fill="none" stroke={active ? "rgba(255,255,255,0.55)" : m.color} strokeOpacity={active ? 1 : 0.35} strokeWidth="0.7" />
      <text x="24" y="24" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-tiro), serif" fontSize={m.glyph.length > 1 ? 13.5 : 16} fill={active ? "#fff" : m.color} style={{ transition: "fill 0.35s" }}>
        {m.glyph}
      </text>
    </svg>
  );
}
