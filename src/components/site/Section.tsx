import type { ReactNode } from "react";

import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow text-muted-foreground">
            <span className="text-primary">{index}</span> / {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-5 max-w-3xl text-3xl font-medium tracking-tight text-balance md:text-5xl md:leading-[1.08]"
          >
            {title}
          </h2>
          {lead ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {lead}
            </p>
          ) : null}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** Italic serif accent used inside headings. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-serif text-[1.08em] font-normal text-primary italic">{children}</em>;
}
