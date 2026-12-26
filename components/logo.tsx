import Image from "next/image";
import { site } from "@/lib/site";

export function Logo({
  tone,
  className = "h-9 w-auto",
  sizes = "200px",
}: {
  tone: "ink" | "paper";
  className?: string;
  sizes?: string;
}) {
  return (
    <Image
      src={tone === "ink" ? "/logo-ink.png" : "/logo.png"}
      alt={site.name}
      width={1695}
      height={512}
      sizes={sizes}
      loading="eager"
      className={className}
    />
  );
}
