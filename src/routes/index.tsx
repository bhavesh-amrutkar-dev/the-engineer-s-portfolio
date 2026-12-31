import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/sections/About";
import { Architecture } from "@/components/sections/Architecture";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Notes } from "@/components/sections/Notes";
import { Projects } from "@/components/sections/Projects";
import { ResumeCta } from "@/components/sections/ResumeCta";
import { Skills } from "@/components/sections/Skills";
import { profile, site } from "@/content/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Narola Infotech" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Savitribai Phule Pune University" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["Java", "Spring Boot", "Microservices", "Apache Kafka", "PostgreSQL", "System Design"],
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Architecture />
      <Notes />
      <ResumeCta />
      <Contact />
    </>
  );
}
