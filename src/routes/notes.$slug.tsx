import { Link, createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Tag } from "@/components/site/Tag";
import { Button } from "@/components/ui/button";
import { getNote } from "@/content/notes";
import { getProject } from "@/content/projects";

export const Route = createFileRoute("/notes/$slug")({
  loader: ({ params }) => {
    const note = getNote(params.slug);
    if (!note) throw notFound();
    return { note };
  },
  head: ({ loaderData }) => {
    const note = loaderData?.note;
    if (!note) {
      return { meta: [{ title: "Note not found — Bhavesh Amrutkar" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${note.title} — Engineering notes · Bhavesh Amrutkar`;
    return {
      meta: [
        { title },
        { name: "description", content: note.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: note.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: NotePage,
  notFoundComponent: NoteNotFound,
  errorComponent: NoteError,
});

function NoteNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-40 pb-32">
      <h1 className="text-3xl font-medium tracking-tight">Note not found</h1>
      <p className="mt-3 text-muted-foreground">That note doesn't exist.</p>
      <Button asChild className="mt-8 rounded-full">
        <Link to="/" hash="notes">
          Back to notes
        </Link>
      </Button>
    </div>
  );
}

function NoteError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-3xl px-6 pt-40 pb-32">
      <h1 className="text-3xl font-medium tracking-tight">This page didn't load</h1>
      <Button asChild className="mt-8 rounded-full">
        <Link to="/">Go home</Link>
      </Button>
    </div>
  );
}

function NotePage() {
  const { note } = Route.useLoaderData();
  const related = note.relatedProjectSlug ? getProject(note.relatedProjectSlug) : undefined;

  return (
    <article className="mx-auto max-w-3xl px-6 pt-28 pb-24 md:pt-36">
      <Link
        to="/"
        hash="notes"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" /> All notes
      </Link>

      <header className="animate-in border-b border-border pt-10 pb-10 duration-700 fade-in slide-in-from-bottom-4">
        <p className="eyebrow text-muted-foreground">
          <span className="text-primary">Engineering note</span> · {note.minutes} min read
        </p>
        <h1 className="mt-5 text-4xl font-medium tracking-tight text-balance md:text-5xl md:leading-[1.08]">
          {note.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-muted-foreground">{note.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {note.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </header>

      {note.sections.map((section) => (
        <section key={section.heading} className="pt-12">
          <h2 className="text-2xl font-medium tracking-tight">{section.heading}</h2>
          <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {section.code ? (
            <figure className="mt-7 overflow-hidden rounded-xl border border-border bg-surface">
              <figcaption className="border-b border-border px-5 py-2.5 font-mono text-xs text-muted-foreground">
                {section.code.language}
              </figcaption>
              <pre tabIndex={0} className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-foreground/90">
                <code>{section.code.source}</code>
              </pre>
            </figure>
          ) : null}
        </section>
      ))}

      {related ? (
        <Link
          to="/projects/$slug"
          params={{ slug: related.slug }}
          className="group mt-16 flex items-center justify-between gap-6 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
        >
          <span className="min-w-0">
            <span className="eyebrow text-muted-foreground">Applied in</span>
            <span className="mt-2 block text-xl font-medium tracking-tight">
              {related.name} — {related.kind}
            </span>
          </span>
          <ArrowRight
            className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </article>
  );
}
