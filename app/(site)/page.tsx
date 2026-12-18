import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/container";
import { PuddleScene } from "@/components/illustrations";
import { MomentChips } from "@/components/moment-chips";
import { Newsletter } from "@/components/newsletter";
import { PostGrid } from "@/components/post-grid";
import { Button, Chip, Wave } from "@/components/ui";
import { photos } from "@/lib/photos";
import { getPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getPosts();
  const featured = posts[0];
  return (
    <Container className="flex flex-col gap-14">
      <section className="grid items-center gap-10 pt-6 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <Chip tone="sunny" size="sm">New this week</Chip>
          <h1 className="font-display text-6xl font-extrabold leading-[0.98] sm:text-7xl lg:text-[88px]">
            Small feet.{" "}
            <span className="underline decoration-puddle decoration-wavy decoration-[5px] underline-offset-[10px]">
              Big adventures.
            </span>
          </h1>
          <p className="max-w-[480px] text-lg leading-relaxed">
            Meet Ace: giraffe-spotter, cornfield inspector and the reason there is flour on the
            kitchen ceiling. His firsts, outings and funny one-liners, kept here by his family.
          </p>
          <div className="flex flex-wrap gap-3.5">
            {featured && <Button href={`/posts/${featured.slug}`}>Read Ace&apos;s latest story</Button>}
            <Button href="/posts" variant="secondary">Browse all stories</Button>
          </div>
        </div>
        <div className="relative rounded-[40px] bg-sky px-8 pb-16 pt-10">
          <PuddleScene className="w-full" />
          <p className="absolute inset-x-6 bottom-6 rotate-[-2deg] rounded-[20px] border-2 border-ink bg-white px-5 py-3 text-center text-sm font-extrabold shadow-chunk">
            Saturday, 8:40am. Cap on backwards. Ready for anything.
          </p>
        </div>
      </section>

      <Wave />
      <MomentChips />

      <section aria-labelledby="gallery" className="flex flex-col gap-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="gallery" className="font-display text-4xl font-extrabold">From the gallery</h2>
          <Link href="/gallery" className="text-sm font-extrabold underline underline-offset-2">
            See every photo
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {photos.slice(0, 4).map((photo) => (
            <li
              key={photo.src}
              style={{ "--tilt": `${photo.tilt}deg` } as React.CSSProperties}
              className="tilt-card overflow-hidden rounded-[24px] border-2 border-ink bg-white shadow-chunk"
            >
              <Link href="/gallery" className="block">
                <div className="relative aspect-square overflow-hidden bg-sky">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 640px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fresh" className="flex flex-col gap-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="fresh" className="font-display text-4xl font-extrabold">Fresh from Ace&apos;s week</h2>
          <Link href="/posts" className="text-sm font-extrabold underline underline-offset-2">
            See every story
          </Link>
        </div>
        {posts.length ? <PostGrid posts={posts.slice(0, 3)} /> : <p className="text-lg">First story coming soon.</p>}
      </section>

      <Newsletter />
    </Container>
  );
}
