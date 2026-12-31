import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { roles } from "@/content/experience";
import { profile } from "@/content/profile";

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Professional experience"
      title={
        <>
          Where I've been <Em>shipping</Em>.
        </>
      }
    >
      <ol className="relative ml-1.5 border-l border-border-strong">
        {roles.map((role) => (
          <li key={role.title + role.company} className="relative pb-14 pl-8 md:pl-12">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-primary ring-4 ring-background"
            />
            <Reveal>
              <p className="eyebrow text-muted-foreground">{role.period}</p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight">
                {role.title}{" "}
                <span className="text-muted-foreground">
                  ·{" "}
                  {role.companyUrl ? (
                    <a
                      href={role.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-foreground"
                    >
                      {role.company}
                    </a>
                  ) : (
                    role.company
                  )}
                  , {role.location}
                </span>
              </h3>
              {role.note ? (
                <p className="mt-3 inline-flex rounded-full border border-primary/40 px-3 py-1 font-mono text-xs text-primary">
                  {role.note}
                </p>
              ) : null}
              <ul className="mt-6 max-w-3xl space-y-3 leading-relaxed text-muted-foreground">
                {role.bullets.map((b) => (
                  <li key={b} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1 rounded-full bg-muted-foreground" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
                {role.engagements.map((e) => (
                  <Link
                    key={e.slug}
                    to="/projects/$slug"
                    params={{ slug: e.slug }}
                    className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
                  >
                    <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                    <p className="mt-2 flex items-center justify-between gap-3 font-medium tracking-tight">
                      {e.name}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                      />
                    </p>
                    <p className="text-sm text-muted-foreground">{e.kind}</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </li>
        ))}

        <li className="relative pl-8 md:pl-12">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[5px] size-[9px] rounded-full border border-border-strong bg-background ring-4 ring-background"
          />
          <Reveal>
            <p className="eyebrow text-muted-foreground">{profile.education.period}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight">
              {profile.education.degree}{" "}
              <span className="text-muted-foreground">· {profile.education.school}</span>
            </h3>
            <p className="mt-2 text-muted-foreground">{profile.education.detail}</p>
          </Reveal>
        </li>
      </ol>

      <div className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <h3 className="eyebrow text-muted-foreground">Recognition</h3>
          <ul className="mt-5 divide-y divide-border">
            {profile.recognition.map((r) => (
              <li key={r.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-4">
                <div className="min-w-0">
                  <p className="font-medium tracking-tight">{r.title}</p>
                  {r.detail ? <p className="mt-1 text-sm text-muted-foreground">{r.detail}</p> : null}
                </div>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  View<span className="sr-only">: {r.title}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="eyebrow text-muted-foreground">Certifications</h3>
          <ul className="mt-5 divide-y divide-border">
            {profile.certifications.map((c) => (
              <li key={c} className="py-4 text-foreground/90">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
