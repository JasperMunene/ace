import { cacheLife, cacheTag } from "next/cache";
import { defineQuery } from "next-sanity";
import type { PortableTextBlock } from "@portabletext/react";
import { client } from "./sanity/client";
import type { Art } from "./moments";

export type SanityImage = {
  asset: { _ref: string };
  alt?: string;
  caption?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  minutes: number;
  moment: string;
  age: number;
  art: Art;
  author: string | null;
  coverImage: SanityImage | null;
  body?: PortableTextBlock[];
};

const CARD_FIELDS = /* groq */ `
  "slug": slug.current,
  title,
  excerpt,
  "date": publishedAt,
  moment,
  age,
  "art": coalesce(art, "puddle"),
  author,
  coverImage,
  "minutes": math::max([1, round(length(pt::text(body)) / 1100)])
`;

const postsQuery = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {${CARD_FIELDS}}`);
const postQuery = defineQuery(
  `*[_type == "post" && slug.current == $slug][0] {${CARD_FIELDS}, body}`,
);

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");
  return client.fetch(postsQuery);
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("sanity");
  return client.fetch(postQuery, { slug });
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
