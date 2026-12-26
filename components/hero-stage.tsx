"use client";

import { useRef } from "react";
import { groundAt } from "@/lib/work";
import { Reel } from "./reel";

// The hero takes its colour from whichever shot of the reel is on screen.
export function HeroStage({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLElement>(null);

  const onTime = (seconds: number) => {
    stage.current?.style.setProperty("--ground", groundAt(seconds));
  };

  return (
    <section
      ref={stage}
      className="stage gutter grid gap-10 pb-10 pt-[calc(var(--header-h)+2rem)] text-ink lg:min-h-svh lg:grid-cols-[1fr_auto] lg:gap-14 lg:pb-[clamp(1.25rem,3.4vw,3.5rem)] lg:pt-(--header-h)"
    >
      <div className="flex flex-col justify-end">{children}</div>
      <Reel
        onTime={onTime}
        sizes="(min-width: 1024px) 50vh, 92vw"
        className="unveil hero-reel"
      />
    </section>
  );
}
