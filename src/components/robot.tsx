/** A council member's face: it blinks and its antenna pulses. Pure SVG, no JavaScript needed. */
export function Robot({ color, size = 40, delay = 0 }: { color: string; size?: number; delay?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden className="block overflow-visible">
      <line x1="20" y1="3.5" x2="20" y2="9" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="20" cy="3.2" r="2.3" fill={color}>
        <animate attributeName="opacity" values="1;0.3;1" dur="1.6s" begin={`${delay}s`} repeatCount="indefinite" />
      </circle>
      <rect x="1" y="17" width="4" height="9" rx="2" fill={color} fillOpacity="0.6" />
      <rect x="35" y="17" width="4" height="9" rx="2" fill={color} fillOpacity="0.6" />
      <rect x="4" y="8" width="32" height="27" rx="10" fill={color} />
      <rect x="8" y="13.5" width="24" height="12" rx="6" fill="#0c0a1a" />
      <rect x="12.4" y="16.6" width="5.2" height="5.8" rx="2.6" fill="#fff6e6" className="eye" style={{ animationDelay: `${-delay}s` }} />
      <rect x="22.4" y="16.6" width="5.2" height="5.8" rx="2.6" fill="#fff6e6" className="eye" style={{ animationDelay: `${-delay}s` }} />
      <rect x="15.5" y="28.6" width="9" height="1.9" rx="0.95" fill="#0c0a1a" fillOpacity="0.5" />
    </svg>
  );
}

