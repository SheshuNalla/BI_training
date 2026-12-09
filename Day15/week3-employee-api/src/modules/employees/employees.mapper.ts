
import type { employees } from "../../db/schema/index.js";

type Employee = typeof employees.$inferSelect;

export function mapEmployee(employee: Employee) {
  return {
    id: employee.id,
    name: employee.name,
    email: employee.email,
    department: employee.department,
    createdAt: employee.createdAt,
    updatedAt: employee.updatedAt,
  };
}

export function mapEmployees(employeeList: Employee[]) {
  return employeeList.map(mapEmployee);
}
