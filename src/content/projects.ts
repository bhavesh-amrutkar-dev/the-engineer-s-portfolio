export type ProjectLink = { label: string; href: string; kind: "live" | "github" };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  context: "Professional" | "Personal";
  period?: string;
  summary: string;
  stack: string[];
  /** Short facts shown on the card. Only real numbers from the resume. */
  highlights: string[];
  problem: string[];
  architecture: string[];
  implementation: string[];
  decisions: { title: string; body: string }[];
  outcomes: string[];
  links: ProjectLink[];
  /** id of a diagram in content/architecture.ts */
  architectureId?: string;
};

const githubProfile: ProjectLink = {
  label: "GitHub profile",
  href: "https://github.com/bhavesh-amrutkar-dev",
  kind: "github",
};

export const projects: Project[] = [
  {
    slug: "dontifa",
    name: "Dontifa",
    kind: "E-commerce Platform",
    context: "Professional",
    period: "Feb 2026 – Present",
    summary:
      "Rescued a failing e-commerce platform: a working purchase flow in 2 weeks, Square payments with guest checkout, and a much faster storefront.",
    stack: ["Microservices", "KrakenD API Gateway", "gRPC", "MQTT", "Square Payments", "SSR / ISR"],
    highlights: ["$6,000+/day in sales enabled", "Purchase flow in 2 weeks", "LCP 6s → under 2.5s"],
    problem: [
      "The platform was failing: customers could not reliably complete a purchase, so the store could not sell.",
      "On top of that the storefront was slow, with a Largest Contentful Paint of around 6 seconds.",
    ],
    architecture: [
      "Microservices sit behind a KrakenD API Gateway, which is the single entry point for the storefront.",
      "Services communicate with each other over gRPC and MQTT.",
      "Payments go through Square, covering card, GPay, Apple Pay and Cash App Pay.",
      "The storefront is rendered with SSR/ISR.",
    ],
    implementation: [
      "Delivered a working purchase flow within 2 weeks of taking the platform over.",
      "Integrated Square payments (card, GPay, Apple Pay, Cash App Pay) with guest checkout in under 3 clicks.",
      "Built microservices behind the KrakenD API Gateway, with gRPC and MQTT for service communication.",
      "Cut LCP from 6s to under 2.5s through SSR/ISR, lazy loading and decoupled database queries.",
    ],
    decisions: [
      {
        title: "Purchase flow before everything else",
        body: "A store that cannot take orders has one priority. The first two weeks went into a working path from cart to paid order; performance and structure followed once revenue was flowing.",
      },
      {
        title: "Guest checkout in under 3 clicks",
        body: "Checkout does not require an account, and wallet options (GPay, Apple Pay, Cash App Pay) sit next to card payments to keep the path to payment short.",
      },
      {
        title: "A gateway in front of the services",
        body: "KrakenD gives the storefront one entry point, so services behind it can change without the frontend knowing about each one.",
      },
      {
        title: "Render on the server, load the rest lazily",
        body: "SSR/ISR, lazy loading and decoupling database queries from page rendering brought LCP from 6s to under 2.5s.",
      },
    ],
    outcomes: [
      "Working purchase flow delivered within 2 weeks, enabling $6,000+/day in sales.",
      "LCP reduced from 6s to under 2.5s.",
      "Guest checkout in under 3 clicks with card, GPay, Apple Pay and Cash App Pay.",
    ],
    links: [{ label: "Live site", href: "https://donrifa.com/", kind: "live" }],
    architectureId: "dontifa",
  },
  {
    slug: "salli-app",
    name: "Salli.app",
    kind: "Multi-tenant SaaS",
    context: "Professional",
    period: "Aug 2025 – Jan 2026",
    summary:
      "Multi-tenant SaaS foundation with schema-per-tenant PostgreSQL isolation, credit-based subscriptions, billing webhooks and RBAC.",
    stack: ["PostgreSQL", "Schema-per-tenant", "RBAC", "Billing Webhooks", "Subscriptions"],
    highlights: ["3+ independently deployed apps", "RBAC for 5+ user roles"],
    problem: [
      "Several independently deployed applications needed to run on one SaaS foundation while keeping each tenant's data isolated.",
      "The platform also had to bill by usage and control what each kind of user is allowed to do.",
    ],
    architecture: [
      "Schema-per-tenant isolation in PostgreSQL: each tenant's data lives in its own schema.",
      "The same foundation serves 3+ independently deployed applications.",
      "Credit-based subscriptions, kept in sync with the billing provider through webhooks.",
      "Role-based access control for 5+ user roles.",
    ],
    implementation: [
      "Architected schema-per-tenant PostgreSQL isolation serving 3+ independently deployed applications.",
      "Built credit-based subscriptions and billing webhooks.",
      "Built RBAC for 5+ user roles.",
    ],
    decisions: [
      {
        title: "Isolate tenants at the schema level",
        body: "Giving each tenant its own PostgreSQL schema separates data structurally, rather than relying on every query to filter shared tables by a tenant column.",
      },
      {
        title: "Credits as the billing unit",
        body: "Subscriptions grant credits, and billing webhooks keep the credit balance in line with what the billing provider reports.",
      },
      {
        title: "Permissions through roles",
        body: "With 5+ kinds of user, access is granted to roles rather than to individual users.",
      },
    ],
    outcomes: [
      "One tenancy model serving 3+ independently deployed applications.",
      "RBAC covering 5+ user roles.",
    ],
    links: [],
    architectureId: "salli",
  },
  {
    slug: "banking-microservices",
    name: "Banking Microservices",
    kind: "Distributed Transactions",
    context: "Personal",
    summary:
      "Account, transfer, transaction and notification services coordinated with Saga workflows, Kafka events and idempotent consumers.",
    stack: ["Spring Boot", "Apache Kafka", "PostgreSQL", "Redis"],
    highlights: ["Saga + compensating transactions", "Idempotent Kafka consumers"],
    problem: [
      "A transfer touches several services. Once each service owns its own data, a single ACID transaction can no longer cover the whole operation.",
      "The system still has to end in a correct state when a step fails halfway or a message is delivered more than once.",
    ],
    architecture: [
      "Four services: account, transfer, transaction and notification.",
      "Saga workflows coordinate a transfer, with compensating transactions for failures.",
      "Kafka carries communication between services; consumers are idempotent and the system is eventually consistent.",
      "Redis backs OTP verification; asynchronous Kafka events drive transaction checks and fraud detection.",
    ],
    implementation: [
      "Built account, transfer, transaction and notification services using Saga workflows with compensating transactions.",
      "Designed Kafka-based communication with idempotent consumers and eventual consistency.",
      "Added Redis-backed OTP verification and asynchronous Kafka events for transaction checks and fraud detection.",
    ],
    decisions: [
      {
        title: "Saga instead of a distributed lock",
        body: "Each service commits its own local transaction. If a later step fails, compensating transactions reverse the steps that already completed.",
      },
      {
        title: "Idempotent consumers",
        body: "Kafka can deliver an event more than once. Consumers are written so that processing the same event again does not move money twice.",
      },
      {
        title: "Checks off the request path",
        body: "Transaction checks and fraud detection run from asynchronous Kafka events rather than inside the transfer request.",
      },
      {
        title: "OTP state in Redis",
        body: "One-time passwords are short-lived, so they are verified against Redis rather than stored with long-term data.",
      },
    ],
    outcomes: [],
    links: [githubProfile],
    architectureId: "banking",
  },
  {
    slug: "library-management-system",
    name: "Library Management System",
    kind: "Payments & Concurrency",
    context: "Personal",
    summary:
      "Catalog, loans, renewals and paid memberships, with Razorpay and Stripe behind a Strategy, pessimistic locking and idempotent webhook processing.",
    stack: ["Spring Boot", "JPA", "PostgreSQL", "Redis", "Razorpay", "Stripe"],
    highlights: ["Two payment providers, one interface", "Verified, idempotent webhooks"],
    problem: [
      "A library system with paid memberships needs more than CRUD: payments from two providers must be recorded exactly once, and concurrent requests must not corrupt shared records.",
      "Listing endpoints also need flexible filtering without slow, repeated queries.",
    ],
    architecture: [
      "Modules for catalog, genre, loan, renewal and membership subscriptions.",
      "Razorpay and Stripe integrated behind the Strategy Pattern.",
      "Pessimistic locking, webhook signature verification, amount/currency validation and idempotent processing on the payment path.",
      "JPA Specifications and EntityGraph for filtering and pagination; Redis-backed rate limiting.",
    ],
    implementation: [
      "Developed catalog, genre, loan, renewal and membership subscription modules.",
      "Integrated Razorpay and Stripe using the Strategy Pattern, with pessimistic locking, webhook signature verification, amount/currency validation and idempotent processing.",
      "Added filtering and pagination with JPA Specifications and EntityGraph, plus Redis-backed rate limiting.",
    ],
    decisions: [
      {
        title: "Strategy Pattern for payment providers",
        body: "Razorpay and Stripe sit behind one interface, so the membership flow does not depend on which provider handles a payment.",
      },
      {
        title: "Trust nothing in a webhook until it is verified",
        body: "Each webhook's signature is verified and its amount and currency are validated before any state changes.",
      },
      {
        title: "Pessimistic locking plus idempotency",
        body: "The row being paid for is locked while it is processed, and repeated deliveries of the same event are handled idempotently.",
      },
      {
        title: "Specifications and EntityGraph for queries",
        body: "JPA Specifications compose filters dynamically, and EntityGraph controls which associations are fetched with a page of results.",
      },
    ],
    outcomes: [],
    links: [githubProfile],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
