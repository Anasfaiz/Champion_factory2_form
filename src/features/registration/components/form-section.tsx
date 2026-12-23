import type { ReactNode } from "react";
import Image from "next/image";

type Mark = { src: string; width: number; height: number };

export const marks = {
  play: { src: "/images/patterns/mark-play.svg", width: 96, height: 40 },
  trophy: { src: "/images/patterns/mark-trophy.svg", width: 96, height: 44 },
  bat: { src: "/images/patterns/mark-bat.svg", width: 96, height: 58 },
} satisfies Record<string, Mark>;

type FormSectionProps = { id: string; title: string; mark: Mark; children: ReactNode };

/** Fields sit on a 6-column grid, so short ones share a row. */
export const FormSection = ({ id, title, mark, children }: FormSectionProps) => (
  <section aria-labelledby={id}>
    <div className="relative pb-1.5">
      <div className="flex">
        <h2 id={id} className="slant-end bg-black py-1.5 pr-8 pl-3 font-heading text-base leading-tight font-bold text-white">
          {title}
        </h2>
        <span aria-hidden="true" className="slant-both -ml-2 w-7 bg-gold-500" />
        <span aria-hidden="true" className="slant-both -ml-2 w-5.5 bg-olive-500" />
      </div>
      <Image {...mark} alt="" unoptimized className="draw-in absolute right-0 bottom-2.5 h-7 w-auto" />
      <span aria-hidden="true" className="pen-line draw-in absolute inset-x-0 bottom-0 h-2" />
    </div>
    <div className="grid grid-cols-6 gap-x-3 gap-y-2.5 pt-3">{children}</div>
  </section>
);
