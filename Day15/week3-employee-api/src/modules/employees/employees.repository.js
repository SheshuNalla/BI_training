import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { employees } from "../../db/schema/index.js";
export const employeeRepository = {
    async findAll() {
        return db.select().from(employees);
    },
    async findById(id) {
        const result = await db
            .select()
            .from(employees)
            .where(eq(employees.id, id));
        return result[0] ?? null;
    },
    async create(data) {
        const result = await db
            .insert(employees)
            .values(data)
            .returning();
        return result[0];
    },
    async update(id, data) {
        const result = await db
            .update(employees)
            .set({
            ...data,
            updatedAt: new Date(),
        })
            .where(eq(employees.id, id))
            .returning();
        return result[0] ?? null;
    },
    async delete(id) {
        const result = await db
            .delete(employees)
            .where(eq(employees.id, id))
            .returning();
        return result[0] ?? null;
    },
};
//# sourceMappingURL=employees.repository.js.map