import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Featured projects"
      title={
        <>
          Case studies, not <Em>screenshots</Em>.
        </>
      }
      lead="Each project covers the problem, the architecture, how it was implemented and the engineering decisions behind it."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 100} className="h-full">
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
