import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { MomentChips } from "@/components/moment-chips";
import { PostGrid } from "@/components/post-grid";
import { getMoment, moments } from "@/lib/moments";
import { getPosts } from "@/lib/posts";

export const generateStaticParams = () => moments.map((m) => ({ moment: m.slug }));

export async function generateMetadata({ params }: PageProps<"/moments/[moment]">): Promise<Metadata> {
  const { moment } = await params;
  const m = getMoment(moment);
  return m ? { title: m.label } : {};
}

export default async function MomentPage({ params }: PageProps<"/moments/[moment]">) {
  const { moment } = await params;
  const m = getMoment(moment);
  if (!m) notFound();
  const matches = (await getPosts()).filter((p) => p.moment === m.slug);

  return (
    <Container className="flex flex-col gap-10">
      <h1 className="font-display text-5xl font-extrabold sm:text-7xl">{m.label}</h1>
      <MomentChips />
      {matches.length ? (
        <PostGrid posts={matches} />
      ) : (
        <p className="text-lg">No stories here yet. Check back soon.</p>
      )}
    </Container>
  );
}
