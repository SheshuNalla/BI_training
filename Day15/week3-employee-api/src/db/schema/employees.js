import { pgTable, uuid, varchar, timestamp, } from "drizzle-orm/pg-core";
export const employees = pgTable("employees", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 255 })
        .notNull()
        .unique(),
    department: varchar("department", { length: 100 })
        .notNull(),
    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at")
        .defaultNow()
        .notNull(),
});
//# sourceMappingURL=employees.js.map