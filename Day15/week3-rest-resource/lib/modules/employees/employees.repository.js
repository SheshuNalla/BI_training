import { eq, and } from "drizzle-orm";
import { db } from "../../db/client.js";
import { employees } from "../../db/schema/index.js";
export const employeeRepository = {
    findAll(tenantId) {
        return db
            .select()
            .from(employees)
            .where(eq(employees.tenantId, tenantId));
    },
    findById(tenantId, id) {
        return db
            .select()
            .from(employees)
            .where(and(eq(employees.tenantId, tenantId), eq(employees.id, id)))
            .limit(1);
    },
    create(data) {
        return db.insert(employees).values(data).returning();
    },
    update(tenantId, id, data) {
        return db
            .update(employees)
            .set({ ...data, updatedAt: new Date() })
            .where(and(eq(employees.tenantId, tenantId), eq(employees.id, id)))
            .returning();
    },
    delete(tenantId, id) {
        return db
            .delete(employees)
            .where(and(eq(employees.tenantId, tenantId), eq(employees.id, id)))
            .returning();
    },
};
//# sourceMappingURL=employees.repository.js.map