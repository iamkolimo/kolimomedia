"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site";
import { serviceVisuals } from "@/lib/work";
import { Arrow } from "./arrow";

// Pointing at a service opens it: the title stretches, its shot takes the
// frame, and the section takes that shot's colour. On touch, scrolling does it.
export function ServiceIndex() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    list.current
      ?.querySelectorAll("[data-index]")
      .forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="stage gutter py-20 text-ink lg:py-28"
      style={
        {
          "--ground": serviceVisuals[services[active].slug].color,
        } as React.CSSProperties
      }
    >
      <h2 className="max-w-[30ch] text-2xl font-semibold leading-snug lg:text-3xl">
        Four disciplines, one studio.
      </h2>

      <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_minmax(0,24vw)] lg:gap-14">
        <ul ref={list} className="min-w-0">
          {services.map((service, i) => (
            <li
              key={service.slug}
              data-index={i}
              data-active={active === i}
              className="service-row border-t-2 border-ink last:border-b-2"
            >
              <Link
                href={`/services#${service.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="block py-6 lg:py-7"
              >
                <h3 className="display service-title text-[clamp(2.25rem,9.5vw,3.5rem)] lg:whitespace-nowrap lg:text-[clamp(3rem,5.4vw,6rem)]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[58ch] text-lg leading-relaxed">
                  {service.summary}
                </p>
                <span className="relative mt-5 block aspect-[4/3] overflow-hidden lg:hidden">
                  <Image
                    src={serviceVisuals[service.slug].still.src}
                    alt=""
                    fill
                    sizes="92vw"
                    className="object-cover"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative hidden aspect-[9/16] self-center overflow-hidden lg:block" aria-hidden>
          {services.map((service, i) => (
            <Image
              key={service.slug}
              src={serviceVisuals[service.slug].still.src}
              alt=""
              fill
              sizes="24vw"
              className="object-cover transition-[clip-path] duration-700 ease-out-expo"
              style={{
                clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
              }}
            />
          ))}
        </div>
      </div>

      <Link href="/services" className="btn mt-12">
        What each one includes
        <Arrow />
      </Link>
    </section>
  );
}
