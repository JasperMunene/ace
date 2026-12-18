import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/container";
import { Chip, Wave } from "@/components/ui";
import { photos } from "@/lib/photos";

export const metadata: Metadata = { title: "Journey" };

type Milestone = {
  age: string;
  title: string;
  body: string;
  photoIndex: number;
};

const milestones: Milestone[] = [
  {
    age: "Age 2",
    title: "First big outing",
    body: "A trip to the giraffe centre, a palm-tree polo shirt and absolutely no interest in standing still for photos.",
    photoIndex: 0,
  },
  {
    age: "Age 2",
    title: "Kitchen helper",
    body: "Every baking session ends the same way: flour on the face, a hand over the mouth and no crumbs left for anyone else.",
    photoIndex: 1,
  },
  {
    age: "Age 3",
    title: "Best mates",
    body: "Cheek-to-cheek selfies with Uncle. Two peace signs, one very serious pout and a restaurant full of people watching.",
    photoIndex: 2,
  },
  {
    age: "Age 3",
    title: "Farm explorer",
    body: "Arms folded, black cap on, inspecting the cornfield like a very small agricultural inspector.",
    photoIndex: 3,
  },
  {
    age: "Age 3",
    title: "Into the wild",
    body: "Wellies, a forest trail and a crouch that means he has found something fascinating in the leaves.",
    photoIndex: 4,
  },
];

export default function JourneyPage() {
  return (
    <Container className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h1 className="font-display text-5xl font-extrabold sm:text-6xl">Ace&apos;s journey</h1>
        <p className="max-w-[560px] text-lg leading-relaxed">
          From first outings to full-blown forest expeditions. A rough timeline of Ace&apos;s
          adventures so far — placeholder copy, swap in the real stories whenever you like.
        </p>
      </div>

      <Wave />

      <ol className="flex flex-col gap-10 border-l-2 border-ink pl-8 sm:pl-12">
        {milestones.map((m, i) => {
          const photo = photos[m.photoIndex];
          return (
            <li key={m.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[45px] top-6 h-5 w-5 rounded-full border-2 border-ink bg-puddle sm:-left-[61px]"
              />
              <div
                style={{ "--tilt": `${photo.tilt}deg` } as React.CSSProperties}
                className={`tilt-card flex max-w-[560px] flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-white shadow-chunk-lg ${
                  i % 2 ? "sm:ml-auto" : ""
                }`}
              >
                <div className="relative h-[280px] overflow-hidden bg-sky">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 560px, calc(100vw - 96px)"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-3 px-6 pb-6 pt-5">
                  <Chip tone={photo.tone} size="sm">
                    {m.age}
                  </Chip>
                  <h2 className="font-display text-2xl font-extrabold leading-tight">{m.title}</h2>
                  <p className="text-[15px] leading-relaxed">{m.body}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
