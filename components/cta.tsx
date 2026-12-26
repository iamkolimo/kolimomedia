import Link from "next/link";
import { Arrow } from "./arrow";

export function Cta({
  title,
  children,
  label = "Start a project",
}: {
  title: string;
  children?: React.ReactNode;
  label?: string;
}) {
  return (
    <section className="gutter bg-marigold py-24 text-ink lg:py-36">
      <h2 className="display max-w-[13ch] text-[clamp(3rem,10vw,10rem)]">{title}</h2>
      <div className="mt-10 flex flex-col items-start gap-8 lg:mt-14 lg:flex-row lg:items-center lg:gap-12">
        <Link href="/contact" className="btn text-lg">
          {label}
          <Arrow />
        </Link>
        {children && <p className="max-w-[46ch] text-lg leading-relaxed">{children}</p>}
      </div>
    </section>
  );
}
