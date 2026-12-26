"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/lib/site";
import { Arrow } from "./arrow";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

// Contact is the button, so it doesn't need a second link beside it.
const links = navLinks.filter((l) => l.href !== "/" && l.href !== "/contact");

export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  // Sits clear on the page at the top, leaves on the way down, and comes back
  // as a solid bar on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 16) {
        setHidden(false);
        setSolid(false);
      } else if (y > last + 6) {
        setHidden(true); // keeps its colours until it is off screen
      } else if (y < last - 6) {
        setHidden(false);
        setSolid(true);
      } else return;
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onInk = solid || pathname === "/portfolio";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 duration-300 focus-within:translate-y-0 ${
        solid ? "transition-[translate]" : "transition-[translate,background-color]"
      } ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${solid ? "bg-ink" : "bg-transparent"} ${onInk ? "text-paper" : "text-ink"}`}
    >
      <div className="gutter flex h-(--header-h) items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, home`}>
          <Logo tone={onInk ? "paper" : "ink"} />
        </Link>

        <div className="flex items-center gap-9">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {links.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-2 font-semibold decoration-2 underline-offset-8 hover:underline ${
                    active ? "underline" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          {pathname !== "/contact" && (
            <Link
              href="/contact"
              className={`btn !hidden !min-h-11 !px-5 md:!inline-flex ${onInk ? "btn-invert" : ""}`}
            >
              Start a project
              <Arrow />
            </Link>
          )}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
