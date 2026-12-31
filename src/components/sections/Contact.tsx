import { ArrowUpRight, Mail } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/site/Icons";
import { Reveal } from "@/components/site/Reveal";
import { Em, Section } from "@/components/site/Section";
import { profile } from "@/content/profile";

export function Contact() {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, external: false },
    { label: "GitHub", value: profile.githubHandle, href: profile.github, icon: GithubIcon, external: true },
    { label: "LinkedIn", value: profile.linkedinHandle, href: profile.linkedin, icon: LinkedinIcon, external: true },
  ];

  return (
    <Section
      id="contact"
      index="08"
      eyebrow="Contact"
      title={
        <>
          Let's talk about <Em>backend</Em> engineering roles.
        </>
      }
      lead="The quickest way to reach me is email. I'm also on GitHub and LinkedIn."
    >
      <Reveal>
        <ul className="grid gap-4 md:grid-cols-3">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <span className="flex items-center justify-between">
                  <c.icon className="size-5 text-primary" aria-hidden="true" />
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
                <span className="eyebrow mt-8 text-muted-foreground">{c.label}</span>
                <span className="mt-2 font-medium tracking-tight break-all">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
