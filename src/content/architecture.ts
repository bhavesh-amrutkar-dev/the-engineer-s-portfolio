export type DiagramNode = { name: string; note?: string };
export type DiagramLayer = { label: string; nodes: DiagramNode[]; link?: string };

export type Architecture = {
  id: string;
  tab: string;
  title: string;
  summary: string;
  /** Rendered top to bottom; `link` labels the connection to the next layer. */
  layers: DiagramLayer[];
  properties: { title: string; body: string }[];
  projectSlug: string;
};

export const architectures: Architecture[] = [
  {
    id: "banking",
    tab: "Distributed transactions",
    title: "Banking microservices with Saga workflows",
    summary:
      "A money transfer spans several services, so no single database transaction can cover it. Each step commits locally and publishes an event; failures trigger compensating transactions.",
    layers: [
      {
        label: "Services",
        nodes: [
          { name: "Account Service" },
          { name: "Transfer Service" },
          { name: "Transaction Service" },
          { name: "Notification Service" },
        ],
        link: "Saga events · idempotent consumers",
      },
      {
        label: "Messaging",
        nodes: [{ name: "Apache Kafka", note: "Service communication, transaction checks, fraud detection" }],
        link: "Local transactions",
      },
      {
        label: "State",
        nodes: [
          { name: "PostgreSQL", note: "Service data" },
          { name: "Redis", note: "OTP verification" },
        ],
      },
    ],
    properties: [
      { title: "Saga workflows", body: "Compensating transactions undo completed steps when a later step fails." },
      { title: "Idempotent consumers", body: "A redelivered Kafka event does not apply the same change twice." },
      { title: "Eventual consistency", body: "Services converge through events instead of sharing one transaction." },
    ],
    projectSlug: "banking-microservices",
  },
  {
    id: "dontifa",
    tab: "E-commerce platform",
    title: "Dontifa: gateway-fronted microservices",
    summary:
      "A storefront rendered with SSR/ISR talks to microservices through a single KrakenD API Gateway. Services communicate over gRPC and MQTT, and Square handles payments.",
    layers: [
      {
        label: "Storefront",
        nodes: [{ name: "Web storefront", note: "SSR / ISR, lazy loading, guest checkout" }],
        link: "HTTP",
      },
      {
        label: "Edge",
        nodes: [{ name: "KrakenD API Gateway", note: "Single entry point to the services" }],
        link: "Routes requests",
      },
      {
        label: "Services",
        nodes: [{ name: "Backend microservices", note: "gRPC and MQTT between services" }],
        link: "Payment requests",
      },
      {
        label: "Payments",
        nodes: [{ name: "Square", note: "Card, GPay, Apple Pay, Cash App Pay" }],
      },
    ],
    properties: [
      { title: "One entry point", body: "The gateway keeps the storefront decoupled from individual services." },
      { title: "Fast first paint", body: "SSR/ISR, lazy loading and decoupled database queries cut LCP from 6s to under 2.5s." },
      { title: "Short checkout", body: "Guest checkout completes in under 3 clicks." },
    ],
    projectSlug: "dontifa",
  },
  {
    id: "salli",
    tab: "Multi-tenant SaaS",
    title: "Salli.app: schema-per-tenant isolation",
    summary:
      "Several independently deployed applications share one platform. Each tenant's data lives in its own PostgreSQL schema, with roles and credit-based billing on top.",
    layers: [
      {
        label: "Applications",
        nodes: [{ name: "App 1" }, { name: "App 2" }, { name: "App 3+" }],
        link: "Tenant-scoped requests",
      },
      {
        label: "Platform",
        nodes: [
          { name: "RBAC", note: "5+ user roles" },
          { name: "Subscriptions", note: "Credit-based" },
          { name: "Billing webhooks" },
        ],
        link: "Resolves the tenant's schema",
      },
      {
        label: "PostgreSQL",
        nodes: [{ name: "schema: tenant_a" }, { name: "schema: tenant_b" }, { name: "schema: tenant_n" }],
      },
    ],
    properties: [
      { title: "Isolation by schema", body: "Tenant data is separated at the schema level instead of by a column in shared tables." },
      { title: "Independent deployments", body: "3+ applications are deployed independently on the same foundation." },
      { title: "Role-based access", body: "RBAC covers 5+ user roles." },
    ],
    projectSlug: "salli-app",
  },
];
