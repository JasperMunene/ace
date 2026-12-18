import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Container narrow className="flex flex-col gap-6">
      <h1 className="font-display text-5xl font-extrabold sm:text-6xl">About Ace</h1>
      <p className="text-lg leading-relaxed">
        Ace is small, fast and always slightly sticky. He loves giraffes, cornfields, tractor
        rides and being in charge of the flour. This is his little corner of the internet: the
        firsts, the mess and the very funny things he says, written down before everyone forgets
        them.
      </p>
      <p className="text-lg leading-relaxed">
        Keep scrolling for stories, photos and the milestones that made us laugh. Placeholder
        copy — replace with the real about text whenever you&apos;re ready.
      </p>
      <h2 id="contact" className="font-display text-2xl font-extrabold">Contact</h2>
      <p className="text-lg">Add a contact address here.</p>
      <h2 id="privacy" className="font-display text-2xl font-extrabold">Privacy</h2>
      <p className="text-lg">Add the privacy policy here.</p>
    </Container>
  );
}
