export type NoteSection = { heading: string; paragraphs: string[]; code?: { language: string; source: string } };

export type Note = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  minutes: number;
  sections: NoteSection[];
  relatedProjectSlug?: string;
};

/** Engineering notes. Add, edit or remove entries here; each becomes a page at /notes/<slug>. */
export const notes: Note[] = [
  {
    slug: "saga-pattern-compensating-transactions",
    title: "Sagas and compensating transactions",
    summary: "How a multi-service operation stays correct without a distributed transaction.",
    tags: ["Microservices", "Distributed Transactions", "Kafka"],
    minutes: 4,
    relatedProjectSlug: "banking-microservices",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "In a monolith, a transfer is one database transaction: debit, credit, record, commit. When accounts, transfers and transactions belong to separate services with separate databases, that single ACID boundary is gone.",
          "Two-phase commit can restore it, but it couples every participant's availability to a coordinator and holds locks across network calls.",
        ],
      },
      {
        heading: "The idea",
        paragraphs: [
          "A Saga splits the operation into a sequence of local transactions. Each service commits its own step and emits an event that triggers the next one.",
          "There is no global rollback. Instead, every step that changes state has a compensating transaction: a new, forward-moving operation that semantically undoes it, such as crediting back a debit.",
        ],
        code: {
          language: "text",
          source:
            "debit source      -> compensate: credit source\ncredit target     -> compensate: debit target\nrecord transfer   -> compensate: mark transfer FAILED\nnotify customer   -> (no compensation needed)",
        },
      },
      {
        heading: "What to get right",
        paragraphs: [
          "Compensations must be idempotent and must be able to succeed later, because they can be retried.",
          "Other requests can observe intermediate states, so the model needs explicit statuses such as PENDING, COMPLETED and FAILED rather than assuming isolation.",
          "The result is eventual consistency: the system is briefly inconsistent between steps and converges once the Saga finishes or compensates.",
        ],
      },
    ],
  },
  {
    slug: "idempotent-consumers-and-webhooks",
    title: "Idempotent consumers and payment webhooks",
    summary: "At-least-once delivery means every handler must be safe to run twice.",
    tags: ["Idempotency", "Kafka", "Payments"],
    minutes: 4,
    relatedProjectSlug: "library-management-system",
    sections: [
      {
        heading: "Duplicates are normal",
        paragraphs: [
          "Kafka consumers can see the same record again after a rebalance or a failed offset commit. Payment providers retry webhooks until they receive a success response. In both cases the sender cannot know whether the first attempt was processed.",
          "So the receiver has to make the second delivery harmless.",
        ],
      },
      {
        heading: "A processed-event record",
        paragraphs: [
          "The simplest reliable approach is to store the event's unique id in the same database transaction as the state change, with a unique constraint. A duplicate fails the insert and is skipped.",
        ],
        code: {
          language: "java",
          source:
            "@Transactional\npublic void handle(PaymentEvent event) {\n    if (processedEvents.existsById(event.id())) {\n        return; // already applied\n    }\n    processedEvents.save(new ProcessedEvent(event.id()));\n    memberships.activate(event.membershipId());\n}",
        },
      },
      {
        heading: "Webhooks need more than deduplication",
        paragraphs: [
          "A webhook endpoint is public, so the signature is verified against the raw request body before anything else happens.",
          "The amount and currency in the event are compared with what the order expects. A valid signature on the wrong amount is still a problem.",
          "Finally, lock the row being updated so two deliveries arriving at the same moment cannot both pass the check.",
        ],
      },
    ],
  },
  {
    slug: "multi-tenancy-schema-per-tenant",
    title: "Multi-tenancy: schema-per-tenant in PostgreSQL",
    summary: "Where schema-per-tenant sits between shared tables and a database per tenant.",
    tags: ["PostgreSQL", "Multi-tenant SaaS", "System Design"],
    minutes: 3,
    relatedProjectSlug: "salli-app",
    sections: [
      {
        heading: "Three common models",
        paragraphs: [
          "Shared schema: every table has a tenant_id column. Cheapest to run, but isolation depends on every query filtering correctly.",
          "Schema per tenant: one database, one schema per tenant, identical tables in each. Isolation is structural.",
          "Database per tenant: the strongest isolation and the highest operational cost.",
        ],
      },
      {
        heading: "How schema-per-tenant works",
        paragraphs: [
          "Each request is resolved to a tenant, and the connection's search_path is pointed at that tenant's schema for the duration of the request. Application queries stay tenant-unaware.",
        ],
        code: {
          language: "sql",
          source: "SET search_path TO tenant_acme;\nSELECT * FROM invoices;  -- reads tenant_acme.invoices",
        },
      },
      {
        heading: "Trade-offs",
        paragraphs: [
          "Migrations have to run once per schema, so they need to be automated and safe to re-run.",
          "With pooled connections, the search_path must be set at the start of every request and never leak between tenants.",
          "Per-tenant backup, export and deletion become straightforward because a tenant is a schema.",
        ],
      },
    ],
  },
  {
    slug: "optimistic-vs-pessimistic-locking",
    title: "Optimistic vs pessimistic locking in JPA",
    summary: "Choosing a concurrency control strategy by how often writers actually collide.",
    tags: ["JPA", "Concurrency", "PostgreSQL"],
    minutes: 3,
    relatedProjectSlug: "library-management-system",
    sections: [
      {
        heading: "Optimistic locking",
        paragraphs: [
          "Add a @Version column. Every update checks that the version is unchanged and increments it. If another transaction got there first, the update affects zero rows and JPA throws an OptimisticLockException.",
          "No locks are held, so it scales well when conflicts are rare. The cost is that the caller must retry or surface the conflict.",
        ],
      },
      {
        heading: "Pessimistic locking",
        paragraphs: [
          "Lock the row when reading it, so competing transactions wait. In JPA this is a lock mode on the query, which becomes SELECT ... FOR UPDATE.",
        ],
        code: {
          language: "java",
          source:
            "@Lock(LockModeType.PESSIMISTIC_WRITE)\n@Query(\"select p from Payment p where p.id = :id\")\nOptional<Payment> findByIdForUpdate(@Param(\"id\") Long id);",
        },
      },
      {
        heading: "Choosing",
        paragraphs: [
          "Use optimistic locking for typical edits where collisions are unusual and a retry is cheap.",
          "Use pessimistic locking where collisions are expected and a wrong result is expensive, such as payment state or the last available copy of a book. Keep the locked section short and always lock rows in the same order to avoid deadlocks.",
        ],
      },
    ],
  },
];

export function getNote(slug: string): Note | undefined {
  return notes.find((n) => n.slug === slug);
}
