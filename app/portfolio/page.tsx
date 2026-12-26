import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/cta";
import { ProjectFigure } from "@/components/project-figure";
import { Reel } from "@/components/reel";
import { projects, stills } from "@/lib/work";

export const metadata: Metadata = {
  title: "Selected Work from Across Nigeria",
  description:
    "Selected work from Kolimo Multimedia, a creative agency in Nigeria. Production, digital marketing, creative direction, and web/app projects.",
  alternates: { canonical: "/portfolio" },
};

const frames = [
  stills.bottle,
  stills.cyclist,
  stills.guest,
  stills.village,
  stills.tuxedo,
  stills.classroom,
  stills.friends,
  stills.podium,
  stills.pour,
  stills.stage,
];

export default function PortfolioPage() {
  return (
    <>
      <div className="bg-ink text-paper">
        <section className="gutter grid gap-12 pb-20 pt-[calc(var(--header-h)+3rem)] lg:grid-cols-12 lg:gap-x-8 lg:pb-32 lg:pt-[calc(var(--header-h)+6rem)]">
          <div className="lg:col-span-8">
            <h1 className="display max-w-[11ch] text-[clamp(3rem,9.4vw,9.5rem)]">
              Selected projects from across the studio.
            </h1>
            <p className="mt-8 max-w-[48ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
              A cross-section of work from the past three years. Production,
              marketing, creative direction, and the in-between.
            </p>
          </div>
          <Reel
            className="unveil w-full lg:col-span-4"
            sizes="(min-width: 1024px) 31vw, 92vw"
          />
        </section>

        <section
          aria-label="Projects"
          className="grid gap-y-14 pb-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20 lg:pb-40"
        >
          <ProjectFigure
            project={projects.chefStone}
            sizes="100vw"
            className="lg:col-span-12 [&_figcaption]:px-[clamp(1.25rem,3.4vw,3.5rem)]"
          />
          <ProjectFigure
            project={projects.marksToast}
            sizes="(min-width: 1024px) 38vw, 70vw"
            className="w-[70%] pl-[clamp(1.25rem,3.4vw,3.5rem)] lg:col-span-5 lg:w-full"
          />
          <ProjectFigure
            project={projects.marksCocktail}
            sizes="(min-width: 1024px) 30vw, 70vw"
            className="ml-auto w-[70%] pr-[clamp(1.25rem,3.4vw,3.5rem)] lg:col-span-4 lg:col-start-9 lg:w-full lg:self-end"
          />
          <ProjectFigure
            project={projects.truckCentre}
            sizes="(min-width: 1024px) 75vw, 100vw"
            className="lg:col-span-9 lg:col-start-4 [&_figcaption]:px-[clamp(1.25rem,3.4vw,3.5rem)]"
          />
          <ProjectFigure
            project={projects.devfest}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="lg:col-span-6 lg:pl-[clamp(1.25rem,3.4vw,3.5rem)] [&_figcaption]:px-[clamp(1.25rem,3.4vw,3.5rem)] lg:[&_figcaption]:px-0"
          />
          <ProjectFigure
            project={projects.lagos}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="lg:col-span-6 lg:pr-[clamp(1.25rem,3.4vw,3.5rem)] [&_figcaption]:px-[clamp(1.25rem,3.4vw,3.5rem)] lg:[&_figcaption]:px-0"
          />
        </section>

        <section aria-labelledby="frames" className="pb-24 lg:pb-36">
          <h2 id="frames" className="display gutter text-[clamp(2.25rem,5vw,4.5rem)]">
            Frames from the reel
          </h2>
          <ul
            tabIndex={0}
            aria-label="Stills from the showreel, scrolls sideways"
            className="scroll-row mt-10 flex snap-x gap-2 overflow-x-auto px-[clamp(1.25rem,3.4vw,3.5rem)] [scroll-padding-inline:clamp(1.25rem,3.4vw,3.5rem)] lg:mt-14"
          >
            {frames.map((still) => (
              <li
                key={still.src}
                className="relative aspect-[9/16] w-[58vw] shrink-0 snap-start sm:w-[34vw] lg:w-[21vw]"
              >
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  sizes="(min-width: 1024px) 21vw, (min-width: 640px) 34vw, 58vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Cta title="Want the same treatment?">
        Have a project in mind? We&apos;d love to read the brief.
      </Cta>
    </>
  );
}
