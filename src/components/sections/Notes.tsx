import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { notes } from "@/content/notes";

export function Notes() {
  return (
    <Section
      id="notes"
      index="06"
      eyebrow="Engineering knowledge"
      title={
        <>
          Notes on the <Em>patterns</Em> I work with.
        </>
      }
      lead="Short write-ups on distributed transactions, idempotency, multi-tenancy and concurrency control."
    >
      <ul className="border-t border-border">
        {notes.map((note, i) => (
          <li key={note.slug} className="border-b border-border">
            <Reveal delay={Math.min(i * 50, 200)}>
              <Link
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className="group grid gap-3 py-7 transition-colors md:grid-cols-[4rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-xl font-medium tracking-tight transition-colors group-hover:text-primary md:text-2xl">
                    {note.title}
                  </span>
                  <span className="mt-2 block text-muted-foreground">{note.summary}</span>
                  <span className="mt-3 block font-mono text-xs text-muted-foreground">
                    {note.tags.join(" · ")}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  {note.minutes} min read
                  <ArrowUpRight
                    className="size-4 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
