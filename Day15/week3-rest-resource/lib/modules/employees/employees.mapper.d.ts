import type { Employee } from "../../db/schema/index.js";
export declare function toEmployeeResponse(employee: Employee): {
    id: string;
    name: string;
    email: string;
    department: string;
    createdAt: Date;
    updatedAt: Date;
};
