import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="gutter flex min-h-svh flex-col justify-end bg-marigold pb-16 pt-(--header-h) text-ink">
      <h1 className="display max-w-[11ch] text-[clamp(3.25rem,11vw,11rem)]">
        This one got cut.
      </h1>
      <p className="mt-8 max-w-[44ch] text-lg leading-relaxed">
        The page you followed isn&apos;t here any more. The work is, though.
      </p>
      <Link href="/portfolio" className="btn mt-8 self-start">
        See our work
        <Arrow />
      </Link>
    </section>
  );
}
