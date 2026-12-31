import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/site/Icons";
import { Em } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16">
        <div className="animate-in duration-700 fade-in slide-in-from-bottom-4">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              {profile.location}
            </span>
          </p>
          <h1 id="hero-title" className="mt-6 text-5xl font-medium tracking-tight sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-2xl leading-snug tracking-tight text-balance text-foreground/90 md:text-3xl">
            {profile.hero.headlineBefore} <Em>{profile.hero.emphasis}</Em> {profile.hero.headlineAfter}
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{profile.hero.intro}</p>

          <ul aria-label="Roles" className="mt-8 flex flex-wrap gap-2">
            {profile.roles.map((role) => (
              <li
                key={role}
                className="rounded-full border border-border-strong px-3.5 py-1.5 font-mono text-xs text-foreground/85"
              >
                {role}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <Link to="/" hash="projects">
                View projects <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
              <a href={profile.resumeUrl} download={profile.resumeFileName}>
                <Download /> Download resume
              </a>
            </Button>
            <div className="flex items-center gap-1 sm:ml-2">
              <Button asChild size="icon-lg" variant="ghost" className="rounded-full">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <GithubIcon />
                </a>
              </Button>
              <Button asChild size="icon-lg" variant="ghost" className="rounded-full">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <LinkedinIcon />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <aside
          aria-label="Profile summary"
          className="animate-in rounded-2xl border border-border bg-card/80 shadow-card backdrop-blur-sm delay-150 duration-700 fill-mode-both fade-in slide-in-from-bottom-4"
        >
          <div className="flex items-center gap-2 border-b border-border px-5 py-3">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            <p className="font-mono text-xs text-muted-foreground">profile.yaml</p>
          </div>
          <dl className="space-y-3 px-5 py-5 font-mono text-[0.8rem]">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
                <dt className="text-muted-foreground">{fact.label}:</dt>
                <dd className="text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
