import type { Post } from "@/lib/posts";
import { PostCard } from "./post-card";

const tilts = [-1.5, 1, -1];

export function PostGrid({ posts, compact }: { posts: Post[]; compact?: boolean }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => (
        <li key={post.slug}>
          <PostCard post={post} tilt={tilts[i % tilts.length]} compact={compact} />
        </li>
      ))}
    </ul>
  );
}
