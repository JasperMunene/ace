import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-sky">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-6 px-6 py-10 sm:px-10 lg:px-14">
        <div>
          <p className="font-display text-2xl font-extrabold">Ace&apos;s Days</p>
          <p className="text-sm">Made with wellies, flour and patience.</p>
        </div>
        <nav aria-label="Footer" className="flex gap-4 text-sm font-extrabold underline underline-offset-2">
          <Link href="/posts">Stories</Link>
          <Link href="/journey">Journey</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">About</Link>
          <Link href="/about#contact">Contact</Link>
          <Link href="/about#privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
