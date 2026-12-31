export type SkillGroup = { title: string; note: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Core Java & Fundamentals",
    note: "Language depth and problem solving",
    items: [
      "Java 17", "OOP", "DSA", "Collections", "Generics", "Exception Handling", "Streams API",
      "Lambda Expressions", "Multithreading", "Executor Framework", "CompletableFuture", "JDBC",
    ],
  },
  {
    title: "Spring Ecosystem",
    note: "APIs and persistence",
    items: [
      "Spring Boot", "Spring Core", "Spring MVC", "Spring Data JPA", "Hibernate", "Spring Security",
      "Spring AOP", "REST APIs", "Dependency Injection", "IoC",
    ],
  },
  {
    title: "Microservices & System Design",
    note: "Patterns for distributed systems",
    items: [
      "Spring Cloud Gateway", "Eureka", "OpenFeign", "Event-Driven Architecture", "Saga Pattern",
      "Transactional Outbox", "Idempotency", "Distributed Transactions", "SOLID", "Strategy Pattern",
      "Multi-tenant SaaS", "API Gateway", "WebSockets", "Redis Caching",
    ],
  },
  {
    title: "Databases & Messaging",
    note: "Storage, queues and consistency",
    items: [
      "PostgreSQL", "MySQL", "MongoDB", "Redis", "Apache Kafka", "RabbitMQ", "SQL Optimization",
      "Indexing", "ACID", "Optimistic Locking", "Pessimistic Locking",
    ],
  },
  {
    title: "Security",
    note: "Auth and API protection",
    items: [
      "JWT", "RBAC", "Refresh Token Rotation", "OAuth2", "Rate Limiting",
      "Webhook Signature Verification",
    ],
  },
  {
    title: "DevOps & Tools",
    note: "Shipping and quality",
    items: [
      "Docker", "AWS (EC2, S3, IAM)", "GitHub Actions", "CI/CD", "Maven", "Git", "GitHub",
      "SonarQube", "Postman",
    ],
  },
  {
    title: "Full Stack & Other Languages",
    note: "Beyond the JVM",
    items: [
      "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "NestJS", "Express.js", "Prisma",
      "Python", "AI/ML", "C++",
    ],
  },
];
