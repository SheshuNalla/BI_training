import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  unique,
  index,
} from "drizzle-orm/pg-core";

export const employees = pgTable(
  "employees",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    tenantId: uuid("tenant_id").notNull(),

    name: varchar("name", { length: 150 }).notNull(),

    email: varchar("email", { length: 255 }).notNull(),

    department: varchar("department", { length: 100 }).notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    unique("employees_tenant_email_unique").on(
      table.tenantId,
      table.email
    ),
    index("employees_tenant_id_idx").on(table.tenantId),
  ]
);

export type Employee = typeof employees.$inferSelect;

export type NewEmployee = typeof employees.$inferInsert;