import Link from "next/link";

export function BoatMark({ className }: { className?: string }) {
  return (
    <svg width="52" height="46" viewBox="0 0 52 46" aria-hidden="true" className={className}>
      <path d="M26 6 L26 30 L8 30 Z" fill="#FFD966" stroke="#1F3A57" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M29 12 L29 30 L44 30 Z" fill="#FFFFFF" stroke="#1F3A57" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M4 32 L48 32 L40 43 L12 43 Z" fill="#8EC5EE" stroke="#1F3A57" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Ace home">
      <BoatMark />
      <span className="font-display text-3xl font-extrabold">ACE</span>
    </Link>
  );
}
