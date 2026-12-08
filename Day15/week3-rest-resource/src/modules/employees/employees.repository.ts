import { eq, and } from "drizzle-orm";
import { db } from "../../db/client.js";
import { employees } from "../../db/schema/index.js";

export const employeeRepository = {
  findAll(tenantId: string) {
    return db
      .select()
      .from(employees)
      .where(eq(employees.tenantId, tenantId));
  },

  findById(tenantId: string, id: string) {
    return db
      .select()
      .from(employees)
      .where(
        and(
          eq(employees.tenantId, tenantId),
          eq(employees.id, id)
        )
      )
      .limit(1);
  },

  create(data: typeof employees.$inferInsert) {
    return db.insert(employees).values(data).returning();
  },

  update(
    tenantId: string,
    id: string,
    data: Partial<typeof employees.$inferInsert>
  ) {
    return db
      .update(employees)
      .set({ ...data, updatedAt: new Date() })
      .where(
        and(
          eq(employees.tenantId, tenantId),
          eq(employees.id, id)
        )
      )
      .returning();
  },

  delete(tenantId: string, id: string) {
    return db
      .delete(employees)
      .where(
        and(
          eq(employees.tenantId, tenantId),
          eq(employees.id, id)
        )
      )
      .returning();
  },
};
