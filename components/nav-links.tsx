"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/posts", label: "Stories" },
  { href: "/journey", label: "Journey" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="flex flex-wrap gap-1 text-[15px] font-extrabold">
      {links.map((l) => {
        const active = pathname === l.href || (l.href === "/posts" && pathname.startsWith("/posts"));
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-4 py-2 ${active ? "bg-sky" : "hover:bg-sky/60"}`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
