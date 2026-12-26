import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { Cta } from "@/components/cta";
import { HeroStage } from "@/components/hero-stage";
import { PostList } from "@/components/post-list";
import { ProjectFigure } from "@/components/project-figure";
import { ServiceIndex } from "@/components/service-index";
import { posts } from "@/lib/journal";
import { projects, stills } from "@/lib/work";

const headline = ["Visual", "stories for", "brands worth", "watching."];

export default function Home() {
  return (
    <>
      <HeroStage>
        <h1 className="display hero-title">
          {headline.map((line, i) => (
            <span
              key={line}
              className="line"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span>{line} </span>
            </span>
          ))}
        </h1>
        <div className="fade-late mt-8 flex flex-col gap-8 lg:mt-10 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
          <p className="max-w-[44ch] text-lg leading-relaxed xl:max-w-[36ch]">
            Kolimo is a creative agency and media company in Nigeria. We help
            organisations sharpen how they look, sound, and move.
          </p>
          <div className="flex flex-wrap gap-3 xl:shrink-0 xl:flex-nowrap">
            <Link href="/contact" className="btn">
              Start a project
              <Arrow />
            </Link>
            <Link href="/portfolio" className="btn btn-ghost">
              See our work
            </Link>
          </div>
        </div>
      </HeroStage>

      <section className="bg-ink py-20 text-paper lg:py-32">
        <div className="gutter flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">Selected work</h2>
          <Link href="/portfolio" className="link mb-2 text-lg font-semibold">
            See all of it
          </Link>
        </div>

        <div className="mt-12 grid gap-y-14 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          <ProjectFigure
            project={projects.truckCentre}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="lg:col-span-8 [&_figcaption]:px-[clamp(1.25rem,3.4vw,3.5rem)]"
          />
          <ProjectFigure
            project={projects.marksCocktail}
            sizes="(min-width: 1024px) 25vw, 70vw"
            className="ml-auto w-[70%] pr-[clamp(1.25rem,3.4vw,3.5rem)] lg:col-span-4 lg:mt-20 lg:w-full"
          />
          <ProjectFigure
            project={projects.marksToast}
            sizes="(min-width: 1024px) 30vw, 70vw"
            className="w-[70%] pl-[clamp(1.25rem,3.4vw,3.5rem)] lg:col-span-4 lg:w-full"
          />
          <ProjectFigure
            project={projects.devfest}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="lg:col-span-8 lg:self-end [&_figcaption]:px-[clamp(1.25rem,3.4vw,3.5rem)] lg:[&_figcaption]:px-0"
          />
        </div>
      </section>

      <ServiceIndex />

      <section className="grid bg-paper lg:grid-cols-12">
        <div className="gutter flex flex-col justify-center py-20 lg:col-span-8 lg:py-32">
          <p className="max-w-[22ch] text-[clamp(2rem,5vw,4.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            We work with ambitious local businesses, established institutions,
            and the people behind them. The work is varied; the standard is not.
          </p>
          <Link href="/about" className="link mt-10 self-start text-lg font-semibold">
            About the studio
          </Link>
        </div>
        <div className="frame order-first aspect-square lg:order-none lg:col-span-4 lg:aspect-auto lg:min-h-full">
          <Image
            src={stills.friends.src}
            alt={stills.friends.alt}
            fill
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="object-cover object-bottom"
          />
        </div>
      </section>

      <section className="gutter bg-paper py-24 lg:py-36">
        <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)]">From the journal</h2>
        <PostList posts={posts.slice(0, 2)} />
      </section>

      <Cta title="Let’s build something worth watching." />
    </>
  );
}
