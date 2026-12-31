import { Download, FileText } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

export function ResumeCta() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="scroll-mt-20 border-t border-border py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="grid gap-8 rounded-2xl border border-border bg-card p-8 shadow-card md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-12">
            <div className="min-w-0">
              <p className="eyebrow text-muted-foreground">
                <span className="text-primary">07</span> / Resume
              </p>
              <h2 id="resume-title" className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
                Prefer the one-page version?
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Skills, experience, projects, education and certifications in a single PDF.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href={profile.resumeUrl} download={profile.resumeFileName}>
                  <Download /> Download resume
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-6">
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <FileText /> View PDF
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
