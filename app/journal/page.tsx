import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { posts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal · Notes from a Creative Agency in Nigeria",
  description:
    "Notes on creative work, briefs, and the craft of building brands, from Kolimo Multimedia, a creative agency in Nigeria.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <section className="gutter bg-paper pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-36 lg:pt-[calc(var(--header-h)+6rem)]">
      <h1 className="display text-[clamp(3.25rem,11vw,11rem)]">Notes on the work.</h1>
      <p className="mt-8 max-w-[48ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
        Short pieces on creative practice: briefs, projects, the craft. Written
        from our studio in Nigeria.
      </p>
      <div className="lg:mt-24">
        <PostList posts={posts} as="h2" />
      </div>
    </section>
  );
}
