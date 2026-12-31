import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title={
        <>
          The <Em>toolkit</Em>, by category.
        </>
      }
    >
      <div className="border-t border-border">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={Math.min(i * 40, 200)}>
            <div className="grid gap-4 border-b border-border py-7 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-10">
              <div>
                <h3 className="font-medium tracking-tight">{group.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground/85 transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
