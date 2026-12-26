import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Cta } from "@/components/cta";
import { formatDate } from "@/lib/format";
import { getAllPostSlugs, getPostBySlug } from "@/lib/journal";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `${site.url}/journal/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: post.publishedAt,
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: "en-NG",
    author: {
      "@type": "Organization",
      "@id": `${site.url}#organization`,
      name: site.name,
    },
    publisher: { "@id": `${site.url}#organization` },
    mainEntityOfPage: `${site.url}/journal/${post.slug}`,
    image: `${site.url}/hero.jpg`,
  };

  return (
    <>
      <article className="gutter bg-paper pb-24 pt-[calc(var(--header-h)+3rem)] lg:pb-36 lg:pt-[calc(var(--header-h)+5rem)]">
        <header>
          <Link href="/journal" className="link text-lg font-semibold">
            Journal
          </Link>
          <h1 className="display mt-8 max-w-[18ch] text-[clamp(2.5rem,7vw,6.75rem)]">
            {post.title}
          </h1>
          <p className="mt-8 text-lg text-ink/70">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            , {post.readingTime}
          </p>
        </header>
        <div className="prose-kolimo mt-14 max-w-[66ch] lg:ml-[33.333%] lg:mt-20">
          {post.body}
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Cta title="Got a brief?">
        If it needs a fresh set of eyes, we&rsquo;d love to read it.
      </Cta>
    </>
  );
}
