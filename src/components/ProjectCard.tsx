import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Tag } from "@/components/site/Tag";
import type { Project } from "@/content/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 md:p-9"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <p className="eyebrow text-muted-foreground">
          <span className="text-primary">{String(index + 1).padStart(2, "0")}</span> · {project.context}
          {project.period ? ` · ${project.period}` : ""}
        </p>
        <ArrowUpRight
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        />
      </div>

      <h3 className="mt-8 text-2xl font-medium tracking-tight md:text-3xl">{project.name}</h3>
      <p className="mt-1 font-serif text-xl text-muted-foreground italic">{project.kind}</p>
      <p className="mt-5 leading-relaxed text-muted-foreground">{project.summary}</p>

      <ul className="mt-6 space-y-2 border-t border-border pt-6">
        {project.highlights.map((h) => (
          <li key={h} className="flex items-baseline gap-3 text-sm text-foreground">
            <span aria-hidden="true" className="size-1 shrink-0 -translate-y-0.5 rounded-full bg-primary" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 pt-8">
        {project.stack.slice(0, 5).map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <span className="mt-6 text-sm font-medium text-foreground">
        Read case study<span className="sr-only">: {project.name}</span>
      </span>
    </Link>
  );
}
