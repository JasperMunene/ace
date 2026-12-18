import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { KidInPuddle, PuddleScene } from "@/components/illustrations";
import { PostBody } from "@/components/post-body";
import { SanityPicture } from "@/components/post-image";
import { PostGrid } from "@/components/post-grid";
import { Chip } from "@/components/ui";
import { getMoment } from "@/lib/moments";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export async function generateStaticParams() {
  const posts = await getPosts();
  // cacheComponents requires at least one param; the placeholder resolves to a 404
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const more = (await getPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);
  const moment = getMoment(post.moment);

  return (
    <article className="flex flex-col gap-12">
      <Container narrow className="flex flex-col gap-4">
        <Link href="/posts" className="text-sm font-extrabold underline underline-offset-2">
          All stories
        </Link>
        <div className="flex gap-2">
          {moment && <Chip tone={moment.cardTone} size="sm">{moment.label}</Chip>}
          <Chip tone="outline" size="sm">Age {post.age}</Chip>
        </div>
        <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-balance sm:text-6xl">
          {post.title}
        </h1>
        <p className="text-lg">{post.excerpt}</p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span aria-hidden="true" className="size-10 rounded-full border-2 border-ink bg-puddle" />
          <span className="font-extrabold">Written by {post.author ?? "Ace's family"}</span>
          <span>{formatDate(post.date)} · {post.minutes} min read</span>
        </div>
      </Container>

      <Container>
        <div className="mx-auto flex h-[220px] max-w-4xl items-center justify-center overflow-hidden rounded-[40px] bg-sky sm:h-[300px]">
          {post.coverImage ? (
            <SanityPicture
              image={post.coverImage}
              width={1200}
              height={700}
              sizes="(min-width: 896px) 896px, 100vw"
              priority
              className="h-full w-full object-cover"
            />
          ) : post.art === "kid" ? (
            <KidInPuddle className="h-4/5" />
          ) : (
            <PuddleScene className="h-4/5" />
          )}
        </div>
      </Container>

      <Container narrow className="flex flex-col gap-6">
        {post.body && <PostBody value={post.body} />}
      </Container>

      {more.length > 0 && (
        <Container className="flex flex-col gap-8">
          <h2 className="font-display text-4xl font-extrabold">More from Ace</h2>
          <PostGrid posts={more} compact />
        </Container>
      )}
    </article>
  );
}
