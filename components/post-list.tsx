import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { JournalPost } from "@/lib/journal";

export function PostList({
  posts,
  as: Title = "h3",
}: {
  posts: JournalPost[];
  as?: "h2" | "h3";
}) {
  return (
    <ul className="mt-10 lg:mt-14">
      {posts.map((post) => (
        <li key={post.slug} className="border-t-2 border-ink last:border-b-2">
          <Link
            href={`/journal/${post.slug}`}
            className="group grid gap-4 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10"
          >
            <Title className="max-w-[24ch] text-balance text-3xl font-bold leading-[1.08] tracking-[-0.025em] decoration-[3px] underline-offset-[6px] group-hover:underline lg:col-span-7 lg:text-[2.75rem]">
              {post.title}
            </Title>
            <div className="lg:col-span-5">
              <p className="max-w-[56ch] text-lg leading-relaxed">{post.description}</p>
              <p className="mt-3 text-ink/70">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                , {post.readingTime}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
