import type { employees } from "../../db/schema/index.js";
type Employee = typeof employees.$inferSelect;
export declare function mapEmployee(employee: Employee): {
    id: string;
    name: string;
    email: string;
    department: string;
    createdAt: Date;
    updatedAt: Date;
};
export declare function mapEmployees(employeeList: Employee[]): {
    id: string;
    name: string;
    email: string;
    department: string;
    createdAt: Date;
    updatedAt: Date;
}[];
export {};
//# sourceMappingURL=employees.mapper.d.ts.map