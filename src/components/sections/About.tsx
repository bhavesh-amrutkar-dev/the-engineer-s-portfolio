import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { profile } from "@/content/profile";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Engineering where <Em>correctness</Em> matters.
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {profile.focusAreas.map((area) => (
              <li key={area.title} className="bg-card p-6">
                <h3 className="font-medium tracking-tight">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
