"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { stills } from "@/lib/work";

// The player is heavy, so the still carries the first paint and the video
// fades in over it.
const ReelPlayer = dynamic(() => import("./reel-player"), { ssr: false });

export function Reel({
  className = "",
  sizes,
  onTime,
}: {
  className?: string;
  sizes: string;
  onTime?: (seconds: number) => void;
}) {
  return (
    <div className={`relative aspect-[9/16] overflow-hidden sm:max-lg:aspect-[4/5] ${className}`}>
      <Image
        src={stills.portrait.src}
        alt=""
        fill
        preload
        sizes={sizes}
        className="object-cover"
      />
      <ReelPlayer onTime={onTime} />
    </div>
  );
}
