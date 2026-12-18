import type { Metadata } from "next";
import { Container } from "@/components/container";
import { MomentChips } from "@/components/moment-chips";
import { PostGrid } from "@/components/post-grid";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Stories" };

export default async function PostsPage() {
  const posts = await getPosts();
  return (
    <Container className="flex flex-col gap-10">
      <h1 className="font-display text-5xl font-extrabold sm:text-7xl">All stories</h1>
      <MomentChips />
      {posts.length ? <PostGrid posts={posts} /> : <p className="text-lg">No stories here yet. Check back soon.</p>}
    </Container>
  );
}
