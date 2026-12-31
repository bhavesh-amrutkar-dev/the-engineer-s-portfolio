import { Link, createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { GithubIcon } from "@/components/site/Icons";
import { Tag } from "@/components/site/Tag";
import { Button } from "@/components/ui/button";
import { architectures } from "@/content/architecture";
import { getProject, projects } from "@/content/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) {
      return { meta: [{ title: "Project not found — Bhavesh Amrutkar" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${project.name}: ${project.kind} — Case study · Bhavesh Amrutkar`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectError,
});

function ProjectNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-40 pb-32">
      <h1 className="text-3xl font-medium tracking-tight">Project not found</h1>
      <p className="mt-3 text-muted-foreground">That case study doesn't exist.</p>
      <Button asChild className="mt-8 rounded-full">
        <Link to="/" hash="projects">
          Back to projects
        </Link>
      </Button>
    </div>
  );
}

function ProjectError({ error }: ErrorComponentProps) {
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

function Block({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-border py-12 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 md:py-16">
      <div>
        <p className="eyebrow text-primary">{label}</p>
        <h2 className="mt-3 text-2xl font-medium tracking-tight">{title}</h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4 text-lg leading-relaxed text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
          <span aria-hidden="true" className="mt-3 size-1.5 rounded-full bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const architecture = architectures.find((a) => a.id === project.architectureId);
  const position = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(position + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-6 pt-28 pb-20 md:pt-36">
      <Link
        to="/"
        hash="projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" /> All projects
      </Link>

      <header className="animate-in pt-10 pb-14 duration-700 fade-in slide-in-from-bottom-4 md:pb-20">
        <p className="eyebrow text-muted-foreground">
          <span className="text-primary">Case study</span> · {project.context}
          {project.period ? ` · ${project.period}` : ""}
        </p>
        <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl md:text-7xl">{project.name}</h1>
        <p className="mt-2 font-serif text-2xl text-primary italic md:text-4xl">{project.kind}</p>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-muted-foreground">{project.summary}</p>

        {project.links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <Button key={link.href} asChild variant="outline" className="rounded-full">
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.kind === "github" ? <GithubIcon /> : <ArrowUpRight />} {link.label}
                </a>
              </Button>
            ))}
          </div>
        ) : null}
      </header>

      <Block label="01" title="Problem">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {project.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Block>

      <Block label="02" title="Architecture">
        <BulletList items={project.architecture} />
        {architecture ? (
          <div className="mt-10">
            <ArchitectureDiagram architecture={architecture} />
          </div>
        ) : null}
      </Block>

      <Block label="03" title="Technologies">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s} className="px-4 py-1.5 text-sm text-foreground/90">
              {s}
            </Tag>
          ))}
        </div>
      </Block>

      <Block label="04" title="Implementation">
        <BulletList items={project.implementation} />
      </Block>

      <Block label="05" title="Engineering decisions">
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {project.decisions.map((d, i) => (
            <li key={d.title} className="bg-card p-6 md:p-8">
              <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-medium tracking-tight">{d.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{d.body}</p>
            </li>
          ))}
        </ol>
      </Block>

      {project.outcomes.length > 0 ? (
        <Block label="06" title="Outcomes">
          <BulletList items={project.outcomes} />
        </Block>
      ) : null}

      {next && next.slug !== project.slug ? (
        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          className="group mt-4 flex items-center justify-between gap-6 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-primary/50 md:p-12"
        >
          <span className="min-w-0">
            <span className="eyebrow text-muted-foreground">Next case study</span>
            <span className="mt-3 block text-2xl font-medium tracking-tight md:text-4xl">{next.name}</span>
          </span>
          <ArrowRight
            className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </article>
  );
}
