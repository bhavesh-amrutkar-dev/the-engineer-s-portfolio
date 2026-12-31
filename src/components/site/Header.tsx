import { Link } from "@tanstack/react-router";
import { Download, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { profile } from "@/content/profile";

const nav = [
  { hash: "about", label: "About" },
  { hash: "skills", label: "Skills" },
  { hash: "experience", label: "Experience" },
  { hash: "projects", label: "Projects" },
  { hash: "architecture", label: "Architecture" },
  { hash: "notes", label: "Notes" },
  { hash: "contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link to="/" className="flex items-center gap-3" aria-label={`${profile.name}, home`}>
          <span className="flex size-8 items-center justify-center rounded-md border border-border-strong font-serif text-base text-primary italic">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline" className="rounded-full">
            <a href={profile.resumeUrl} download={profile.resumeFileName}>
              <Download /> Resume
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button size="icon-sm" variant="ghost" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 border-border bg-background">
              <SheetTitle className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Menu
              </SheetTitle>
              <nav aria-label="Mobile" className="flex flex-col pt-2">
                {nav.map((item) => (
                  <Link
                    key={item.hash}
                    to="/"
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-4 text-lg tracking-tight"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
