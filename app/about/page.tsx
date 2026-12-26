import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/cta";
import { site } from "@/lib/site";
import { stills } from "@/lib/work";

const faces = [stills.friends, stills.classroom, stills.couple, stills.stage];

export const metadata: Metadata = {
  title: "About · A Creative Agency in Nigeria",
  description:
    "Kolimo Multimedia is a creative agency and media company in Nigeria. Building brands through photography, video, branding, digital marketing, and web design since 2014.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Strategy first, craft always",
    body: "Every shoot, every layout, every animation starts with a sharp brief. The best-looking work is also the most considered.",
  },
  {
    title: "One studio, one voice",
    body: "Whether you book us for a logo or a six-month campaign, you get the same team thinking about your brand end-to-end.",
  },
  {
    title: "Made for the long run",
    body: "Brand systems that survive a rebrand, content systems that survive a calendar slip. We design things to last.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-paper pt-[calc(var(--header-h)+3rem)] lg:pt-[calc(var(--header-h)+6rem)]">
        <div className="gutter">
          <h1 className="display max-w-[15ch] text-[clamp(2.75rem,8.6vw,8.75rem)]">
            A multimedia studio building brands worth watching, from{" "}
            {site.location}.
          </h1>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {faces.map((still) => (
            <div key={still.src} className="frame aspect-[4/5] lg:aspect-[3/4]">
              <Image
                src={still.src}
                alt={still.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="gutter grid gap-8 py-20 text-xl leading-relaxed lg:grid-cols-12 lg:py-32 lg:text-2xl lg:leading-relaxed">
          <p className="lg:col-span-6 lg:col-start-1">
            Kolimo Multimedia is a creative agency and media company founded in{" "}
            {site.founded}, a one-stop shop for organisations across Nigeria
            that want to build their brand and reach their audience.
          </p>
          <p className="lg:col-span-5 lg:col-start-8">
            We pair strategic thinking with serious craft across production,
            digital marketing, creative direction, and web & app solutions, so
            every touchpoint pulls in the same direction.
          </p>
        </div>
      </section>

      <section className="gutter bg-ink py-20 text-paper lg:py-32">
        <h2 className="max-w-[30ch] text-2xl font-semibold leading-snug lg:text-3xl">
          Three things we keep coming back to.
        </h2>
        <ul className="mt-10 lg:mt-14">
          {principles.map((p) => (
            <li
              key={p.title}
              className="grid gap-5 border-t-2 border-paper py-9 lg:grid-cols-12 lg:gap-8 lg:py-12"
            >
              <h3 className="display max-w-[12ch] text-[clamp(2.25rem,5.4vw,5.5rem)] lg:col-span-7">
                {p.title}
              </h3>
              <p className="max-w-[48ch] text-lg leading-relaxed lg:col-span-5 lg:self-end">
                {p.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <Cta title="Have a brief? We’d love to read it." label="Get in touch" />
    </>
  );
}
