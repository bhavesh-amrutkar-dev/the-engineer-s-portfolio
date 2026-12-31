export type Engagement = { name: string; kind: string; period: string; slug: string };

export type Role = {
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  note?: string;
  bullets: string[];
  engagements: Engagement[];
};

export const roles: Role[] = [
  {
    title: "Software Engineer",
    company: "Narola Infotech",
    companyUrl: "https://www.narolainfotech.com/",
    location: "Surat",
    period: "Jan 2025 – Present",
    note: "Promoted from Trainee Software Engineer in 6 months",
    bullets: [
      "Build and maintain backend services, REST APIs and microservice integrations for e-commerce, SaaS, AI and healthcare applications.",
      "Build scalable business workflows, maintain data consistency, design database schemas, write complex queries and tune performance on PostgreSQL and MongoDB.",
      "Implement payment gateways, authentication, authorization and third-party APIs across business modules.",
      "Own features end to end and debug production issues through application logs, database analysis and cross-service request tracing, using Git, code reviews, Agile/Scrum and CI/CD.",
    ],
    engagements: [
      { name: "Dontifa", kind: "E-commerce Platform", period: "Feb 2026 – Present", slug: "dontifa" },
      { name: "Salli.app", kind: "Multi-tenant SaaS", period: "Aug 2025 – Jan 2026", slug: "salli-app" },
    ],
  },
];
