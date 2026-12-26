import type { Metadata } from "next";
import { ProjectWizard } from "./project-wizard";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact · Creative Agency in Nigeria",
  description:
    "Brief our studio. We work with brands across Nigeria on production, digital marketing, creative direction, branding, web and apps.",
  alternates: { canonical: "/contact" },
};

const socials = [
  { href: site.social.instagram, label: "Instagram" },
  { href: site.social.twitter, label: "X / Twitter" },
  { href: site.social.linkedin, label: "LinkedIn" },
];

export default function ContactPage() {
  return (
    <section className="grid bg-paper lg:min-h-svh lg:grid-cols-2">
      <div className="gutter flex flex-col justify-between gap-12 bg-marigold pb-12 pt-[calc(var(--header-h)+3rem)] text-ink lg:pb-14 lg:pt-[calc(var(--header-h)+5rem)]">
        <div>
          <h1 className="display max-w-[10ch] text-[clamp(3rem,6.6vw,7rem)]">
            Tell us about your project.
          </h1>
          <p className="mt-8 max-w-[44ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            Big idea, small idea, half-formed idea: we read everything. The more
            context you can share, the more useful our first reply will be.
          </p>
        </div>
        <div className="text-lg font-semibold">
          <a href={`mailto:${site.email}`} className="link text-2xl font-bold">
            {site.email}
          </a>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="gutter py-14 lg:pb-14 lg:pt-[calc(var(--header-h)+5rem)]">
        <ProjectWizard />
      </div>
    </section>
  );
}
