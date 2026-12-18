import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { Wave } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <Container className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h1 className="font-display text-5xl font-extrabold sm:text-6xl">Ace, in pictures</h1>
        <p className="max-w-[560px] text-lg leading-relaxed">
          Flour on faces, boots in the mud and one very serious visit to the giraffes. Every good
          day of Ace&apos;s, collected in one place.
        </p>
      </div>

      <Wave />

      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo) => (
          <li
            key={photo.src}
            style={{ "--tilt": `${photo.tilt}deg` } as React.CSSProperties}
            className="tilt-card flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-white shadow-chunk-lg"
          >
            <div className="relative h-[340px] overflow-hidden bg-sky">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
