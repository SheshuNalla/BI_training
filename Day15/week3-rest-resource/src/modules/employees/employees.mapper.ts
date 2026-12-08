
import type { Employee } from "../../db/schema/index.js";

export function toEmployeeResponse(employee: Employee) {
  return {
    id: employee.id,
    name: employee.name,
    email: employee.email,
    department: employee.department,
    createdAt: employee.createdAt,
    updatedAt: employee.updatedAt,
  };
}
