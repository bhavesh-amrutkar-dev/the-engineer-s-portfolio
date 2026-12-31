import resumeAsset from "@/assets/resume.pdf.asset.json";

/** Everything about the person. Edit here; the pages only render it. */
export const profile = {
  name: "Bhavesh Amrutkar",
  initials: "BA",
  title: "Software Engineer",
  roles: ["Software Engineer", "Full Stack Developer", "Java Backend Engineer", "AI/ML Enthusiast"],
  location: "Pune, Maharashtra, India",
  email: "bhavesh.amrutkar.dev@gmail.com",
  github: "https://github.com/bhavesh-amrutkar-dev",
  githubHandle: "bhavesh-amrutkar-dev",
  linkedin: "https://www.linkedin.com/in/bhaveshamrutkardev",
  linkedinHandle: "in/bhaveshamrutkardev",
  resumeUrl: resumeAsset.url,
  resumeFileName: "Bhavesh-Amrutkar-Resume.pdf",

  hero: {
    // The word in `emphasis` is set in the italic serif accent.
    headlineBefore: "Backend-focused engineer building",
    emphasis: "consistent",
    headlineAfter: "services, payment flows and event-driven systems.",
    intro:
      "Software Engineer with 2 years of professional experience in Java, Spring Boot and microservices architecture. Hands-on with REST API development, database design, payment integrations and event-driven systems.",
  },

  facts: [
    { label: "role", value: "Software Engineer" },
    { label: "company", value: "Narola Infotech" },
    { label: "experience", value: "2 years" },
    { label: "core", value: "Java 17 · Spring Boot" },
    { label: "data", value: "PostgreSQL · Kafka · Redis" },
    { label: "based_in", value: "Pune, India" },
  ],

  about: [
    "I'm a backend-oriented Software Engineer at Narola Infotech, where I build and maintain backend services, REST APIs and microservice integrations for e-commerce, SaaS, AI and healthcare applications. I joined as a Trainee Software Engineer and was promoted within 6 months.",
    "Most of my work sits where correctness matters: payment gateways, authentication and authorization, database schemas and the workflows that keep data consistent across services. I own features end to end and debug production issues through application logs, database analysis and cross-service request tracing.",
    "My foundation is Core Java, multithreading, Spring Security, JPA/Hibernate, distributed transactions, concurrency control and design patterns. Alongside that I work across the stack with React, Next.js, Node.js and TypeScript, and I keep a strong interest in Python and AI/ML.",
  ],

  focusAreas: [
    {
      title: "Backend & APIs",
      body: "REST APIs and business workflows with Java, Spring Boot, Spring Security and JPA/Hibernate.",
    },
    {
      title: "Distributed systems",
      body: "Microservices, Saga workflows, Kafka-based messaging, idempotency and eventual consistency.",
    },
    {
      title: "Payments & security",
      body: "Square, Stripe and Razorpay integrations, webhook verification, JWT, RBAC and rate limiting.",
    },
    {
      title: "Data",
      body: "Schema design, complex queries, indexing and performance tuning on PostgreSQL and MongoDB.",
    },
  ],

  education: {
    degree: "B.E. Computer Engineering",
    school: "Savitribai Phule Pune University, Nashik",
    period: "2021 – 2025",
    detail: "CGPA: 8.0",
  },

  recognition: [
    { title: "Constant Learner Award", detail: "", href: "https://lnkd.in/p/dWCCK4-C" },
    {
      title: "Client Appreciation, Narola Infotech",
      detail: "May 2026 — recognized for turning around The Healthcare Project.",
      href: "https://drive.google.com/file/d/1Yk7gp3LxAzJfFWYiZuwrdVxpma2KSXV2/view?usp=sharing",
    },
    {
      title: "Anveshna Mumbai",
      detail: "Won Rs. 5,000 for an AI assistive system for the visually impaired.",
      href: "https://lnkd.in/p/dStm7Yw6",
    },
    {
      title: "Avishkar",
      detail: "Secured 1st Rank and advanced to Zonal level.",
      href: "https://lnkd.in/p/dEtyga_b",
    },
  ],

  certifications: [
    "AWS Cloud Technical Essentials (Coursera)",
    "Google UX Design (Coursera)",
    "Generative AI: Get Started (Coursera)",
  ],
} as const;

export const site = {
  title: "Bhavesh Amrutkar — Software Engineer · Java Backend & Full Stack",
  description:
    "Portfolio of Bhavesh Amrutkar, a Software Engineer working with Java, Spring Boot, microservices, Kafka and PostgreSQL. Projects, case studies and engineering notes.",
};
