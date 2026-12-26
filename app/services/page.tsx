import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/cta";
import { services } from "@/lib/site";
import { serviceVisuals } from "@/lib/work";

export const metadata: Metadata = {
  title: "Creative Agency Services in Nigeria",
  description:
    "Creative agency services across Nigeria. Brand films, photography, digital marketing, branding, creative direction, and web design. Four disciplines under one roof.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="gutter bg-paper pb-20 pt-[calc(var(--header-h)+3rem)] lg:pb-32 lg:pt-[calc(var(--header-h)+6rem)]">
        <h1 className="display max-w-[14ch] text-[clamp(3rem,9.4vw,9.5rem)]">
          Four disciplines that talk to each other.
        </h1>
        <p className="mt-10 max-w-[56ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
          A creative agency and media company working with brands across
          Nigeria. Sometimes one service is enough, sometimes the whole stack
          pulls together. Either way, you&apos;re working with one team.
        </p>
      </section>

      {services.map((service, i) => {
        const { still, color } = serviceVisuals[service.slug];
        return (
          <section
            key={service.slug}
            id={service.slug}
            style={{ backgroundColor: color }}
            className="grid text-ink lg:min-h-[88svh] lg:grid-cols-12"
          >
            <div
              className={`frame aspect-[4/5] lg:col-span-5 lg:aspect-auto ${
                i % 2 ? "lg:order-last" : ""
              }`}
            >
              <Image
                src={still.src}
                alt={still.alt}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="gutter flex flex-col justify-between gap-14 py-12 lg:col-span-7 lg:py-14">
              <div>
                <h2 className="display text-[clamp(2.75rem,7.2vw,7.5rem)]">
                  {service.title}
                </h2>
                <p className="mt-6 max-w-[48ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                  {service.summary}
                </p>
              </div>
              <ul>
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="border-t-2 border-ink py-3 text-xl font-semibold lg:text-2xl"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <Cta title="Not sure which one fits?" label="Get in touch">
        Tell us about your project and we&apos;ll point you in the right
        direction.
      </Cta>
    </>
  );
}
