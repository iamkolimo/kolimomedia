import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./logo";

const socials = [
  { href: site.social.instagram, label: "Instagram" },
  { href: site.social.twitter, label: "X / Twitter" },
  { href: site.social.linkedin, label: "LinkedIn" },
  { href: site.social.facebook, label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="gutter bg-ink pb-8 pt-16 text-paper lg:pt-24">
      <div className="flex flex-col justify-between gap-14 lg:flex-row">
        <div>
          <p className="max-w-[22ch] text-2xl font-semibold leading-snug lg:text-3xl">
            Building brands from {site.location} since {site.founded}.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="link mt-6 inline-block text-lg font-semibold text-marigold"
          >
            {site.email}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-14 sm:gap-x-24">
          <nav aria-label="Footer">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1.5 text-lg hover:text-marigold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            {socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block py-1.5 text-lg hover:text-marigold"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Logo tone="paper" sizes="100vw" className="mt-20 h-auto w-full lg:mt-28" />
      <p className="mt-10 text-sm text-paper/70">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
