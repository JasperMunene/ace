import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";
import { getMoment } from "@/lib/moments";
import { artBackground, CardArt } from "./illustrations";
import { SanityPicture } from "./post-image";
import { Chip } from "./ui";

export function PostCard({
  post,
  tilt = -1.5,
  compact = false,
}: {
  post: Post;
  tilt?: number;
  compact?: boolean;
}) {
  const moment = getMoment(post.moment);
  return (
    <Link
      href={`/posts/${post.slug}`}
      style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
      className="tilt-card flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-white shadow-chunk-lg"
    >
      <div className={`flex ${compact ? "h-[92px]" : "h-[170px]"} items-center justify-center overflow-hidden ${artBackground[post.art]}`}>
        {post.coverImage ? (
          <SanityPicture
            image={post.coverImage}
            width={640}
            height={compact ? 184 : 340}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        ) : (
          <CardArt art={post.art} className={compact ? "h-16" : "h-28"} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-4">
        {!compact && (
          <div className="flex flex-wrap gap-2">
            {moment && <Chip tone={moment.cardTone} size="sm">{moment.label}</Chip>}
            <Chip tone="outline" size="sm">Age {post.age}</Chip>
          </div>
        )}
        <h3 className={`font-display font-extrabold leading-[1.15] ${compact ? "text-lg" : "text-2xl"}`}>
          {post.title}
        </h3>
        {!compact && <p className="text-[15px] leading-relaxed">{post.excerpt}</p>}
        <p className="mt-auto text-xs font-extrabold">
          {post.minutes} min read · {formatDate(post.date)}
        </p>
      </div>
    </Link>
  );
}
