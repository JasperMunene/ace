import type { Art } from "@/lib/moments";

const INK = "#1F3A57";

export function PuddleScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 270" aria-hidden="true" className={className}>
      <g fill="#FFFFFF" stroke={INK} strokeWidth="3">
        <circle cx="120" cy="90" r="32" /><circle cx="165" cy="68" r="42" /><circle cx="218" cy="88" r="34" />
        <rect x="90" y="88" width="160" height="34" rx="17" />
      </g>
      <g fill="#FFFFFF">
        <circle cx="120" cy="90" r="30.5" /><circle cx="165" cy="68" r="40.5" /><circle cx="218" cy="88" r="32.5" />
        <rect x="91.5" y="89.5" width="157" height="31" rx="15.5" />
      </g>
      <circle cx="368" cy="52" r="32" fill="#FFD966" stroke={INK} strokeWidth="3" />
      <g fill="#8EC5EE" stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M120 140 Q108 160 120 168 Q132 160 120 140 Z" />
        <path d="M170 150 Q158 170 170 178 Q182 170 170 150 Z" />
        <path d="M222 138 Q210 158 222 166 Q234 158 222 138 Z" />
        <ellipse cx="220" cy="224" rx="190" ry="34" />
      </g>
      <ellipse cx="220" cy="226" rx="120" ry="18" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M200 200 L200 150 L168 200 Z" fill="#FFD966" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M206 200 L206 164 L238 200 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M156 204 L254 204 L240 228 L170 228 Z" fill="#FFB9A6" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function Rainbow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 70" aria-hidden="true" className={className}>
      <path d="M20 62 A55 55 0 0 1 130 62" fill="none" stroke="#FFB9A6" strokeWidth="14" strokeLinecap="round" />
      <path d="M42 62 A33 33 0 0 1 108 62" fill="none" stroke="#8EC5EE" strokeWidth="14" strokeLinecap="round" />
      <path d="M62 62 A13 13 0 0 1 88 62" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

export function Socks({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 110" aria-hidden="true" className={className}>
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M22 8 H52 V62 Q52 70 66 76 Q78 82 70 98 H30 Q16 96 22 78 Z" fill="#FFFFFF" />
        <path d="M22 8 H52 V20 H22 Z" fill="#8EC5EE" />
        <path d="M96 8 L122 4 L132 60 Q132 70 142 76 Q150 84 140 98 H104 Q92 92 98 78 Z" fill="#FFD966" transform="translate(-6 0)" />
        <path d="M90 8 L116 4 L118 16 L92 20 Z" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function PuddleDrops({ className }: { className?: string }) {
  const drop = (x: number, y: number, fill: string) => (
    <path d={`M${x} ${y} Q${x - 9} ${y + 16} ${x} ${y + 22} Q${x + 9} ${y + 16} ${x} ${y} Z`} fill={fill} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
  );
  return (
    <svg viewBox="0 0 150 90" aria-hidden="true" className={className}>
      {drop(45, 6, "#CFE6F8")}
      {drop(75, 0, "#FFD966")}
      {drop(105, 8, "#CFE6F8")}
      <ellipse cx="75" cy="66" rx="60" ry="16" fill="#8EC5EE" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="75" cy="67" rx="38" ry="9" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
      <ellipse cx="75" cy="67" rx="16" ry="4" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
    </svg>
  );
}

export function KidInPuddle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 240" aria-hidden="true" className={className}>
      <g fill="#FFFFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        {[[96, 60], [202, 40], [312, 72]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y} Q${x - 11} ${y + 20} ${x} ${y + 28} Q${x + 11} ${y + 20} ${x} ${y} Z`} />
        ))}
      </g>
      <ellipse cx="200" cy="190" rx="85" ry="26" fill="#8EC5EE" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="200" cy="192" rx="52" ry="13" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      <ellipse cx="200" cy="193" rx="25" ry="6" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      <g fill="#FFFFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <rect x="186" y="156" width="12" height="26" />
        <rect x="203" y="156" width="12" height="26" />
      </g>
      <path d="M180 108 H220 L224 156 H176 Z" fill="#FFD966" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="200" cy="82" r="22" fill="#FFB9A6" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}

export function CardArt({ art, className }: { art: Art; className?: string }) {
  switch (art) {
    case "socks":
      return <Socks className={className} />;
    case "rainbow":
      return <Rainbow className={className} />;
    case "kid":
    case "puddle":
      return <PuddleDrops className={className} />;
  }
}

export const artBackground: Record<Art, string> = {
  socks: "bg-blush",
  puddle: "bg-sky",
  kid: "bg-sky",
  rainbow: "bg-butter",
};
