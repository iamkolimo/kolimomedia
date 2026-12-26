"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./logo";

// A native modal dialog: the browser handles focus trapping, Escape, and
// stacking above the transformed header.
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        className="-mr-2 inline-flex min-h-11 items-center px-2 text-lg font-bold md:hidden"
      >
        Menu
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-marigold text-ink backdrop:bg-transparent"
      >
        <div className="gutter flex min-h-full flex-col pb-8">
          <div className="flex h-(--header-h) shrink-0 items-center justify-between">
            <Link href="/" onClick={close} aria-label={`${site.name}, home`}>
              <Logo tone="ink" />
            </Link>
            <button
              type="button"
              onClick={close}
              className="-mr-2 inline-flex min-h-11 items-center px-2 text-lg font-bold"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="my-auto py-10">
            <ul>
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`display block py-2 text-[clamp(2.75rem,14vw,5rem)] ${
                        active ? "underline decoration-4 underline-offset-8" : ""
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <a href={`mailto:${site.email}`} className="link self-start text-lg font-semibold">
            {site.email}
          </a>
        </div>
      </dialog>
    </>
  );
}
