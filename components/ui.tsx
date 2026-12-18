import Link from "next/link";
import type { ReactNode } from "react";
import type { Tone } from "@/lib/moments";

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link href={href} className={`btn ${variant === "primary" ? "bg-puddle" : "bg-white"}`}>
      {children}
    </Link>
  );
}

const toneStyles: Record<Tone, string> = {
  sky: "bg-sky",
  sunny: "bg-sunny",
  blush: "bg-blush",
  outline: "bg-white border-2 border-ink",
};

export function Chip({
  children,
  tone = "sky",
  href,
  size = "md",
}: {
  children: ReactNode;
  tone?: Tone;
  href?: string;
  size?: "sm" | "md";
}) {
  const cls = `inline-block rounded-full font-extrabold ${toneStyles[tone]} ${
    size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm"
  }`;
  return href ? (
    <Link href={href} className={`${cls} hover:-translate-y-0.5 transition-transform`}>
      {children}
    </Link>
  ) : (
    <span className={cls}>{children}</span>
  );
}

export function Wave({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`wave ${className}`} />;
}
