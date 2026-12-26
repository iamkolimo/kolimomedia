import Image from "next/image";
import type { Project } from "@/lib/work";

export function ProjectFigure({
  project,
  sizes,
  className = "",
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="frame">
        <Image
          src={project.src}
          alt={project.alt}
          width={project.width}
          height={project.height}
          sizes={sizes}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3">
        <span className="text-lg font-bold">{project.title}</span>
        <span className="opacity-70">{project.kind}</span>
      </figcaption>
    </figure>
  );
}
