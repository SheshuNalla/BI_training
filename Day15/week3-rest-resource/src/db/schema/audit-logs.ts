import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    tenantId: uuid("tenant_id").notNull(),
    actorId: varchar("actor_id", { length: 128 }).notNull(),
    action: varchar("action", { length: 80 }).notNull(),
    resource: varchar("resource", { length: 80 }).notNull(),
    resourceId: uuid("resource_id").notNull(),
    metadata: jsonb("metadata")
      .$type<Record<string, unknown>>()
      .notNull()
      .default({}),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("audit_logs_tenant_created_at_idx").on(
      table.tenantId,
      table.createdAt
    ),
  ]
);
