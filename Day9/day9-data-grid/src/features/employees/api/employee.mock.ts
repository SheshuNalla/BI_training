import { employees } from "./employees.mock";
import type { Employee } from "../types/employee";

export interface EmployeeResponse {
  data: Employee[];
  total: number;
  limit: number;
  offset: number;
}

export function getEmployees(
  limit: number,
  offset: number
): EmployeeResponse {
  return {
    data: employees.slice(offset, offset + limit),
    total: employees.length,
    limit,
    offset,
  };
}

// New function for charts
export function getAllEmployees(): Employee[] {
  return employees;
}