import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { architectures } from "@/content/architecture";

export function Architecture() {
  const first = architectures[0];
  if (!first) return null;

  return (
    <Section
      id="architecture"
      index="05"
      eyebrow="System design & architecture"
      title={
        <>
          How the <Em>systems</Em> fit together.
        </>
      }
      lead="Architectures from projects I've worked on, reduced to their moving parts and the properties they are designed for."
    >
      <Reveal>
        <Tabs defaultValue={first.id}>
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border bg-surface p-1.5 sm:w-auto">
            {architectures.map((a) => (
              <TabsTrigger
                key={a.id}
                value={a.id}
                className="rounded-lg px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {a.tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {architectures.map((a) => (
            <TabsContent key={a.id} value={a.id} className="mt-8">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start lg:gap-12">
                <ArchitectureDiagram architecture={a} />
                <div>
                  <h3 className="text-2xl font-medium tracking-tight">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{a.summary}</p>
                  <dl className="mt-6 divide-y divide-border border-y border-border">
                    {a.properties.map((p) => (
                      <div key={p.title} className="py-4">
                        <dt className="font-mono text-sm text-primary">{p.title}</dt>
                        <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.body}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: a.projectSlug }}
                    className="group mt-6 inline-flex items-center gap-2 text-sm font-medium"
                  >
                    Read the case study
                    <ArrowRight
                      className="size-4 text-primary transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </Section>
  );
}
