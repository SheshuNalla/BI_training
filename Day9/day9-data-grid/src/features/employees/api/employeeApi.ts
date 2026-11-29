import {
  getEmployees as getMockEmployees,
  getAllEmployees as getAllMockEmployees,
} from "./employee.mock";
import type { Employee } from "../types/employee";
import {
  getEmployeesFromApi,
  getAllEmployeesFromApi,
} from "./employee.api";

export async function getEmployees(limit: number, offset: number) {
  const useMock = import.meta.env.VITE_USE_MOCK === "true";

  return useMock
    ? getMockEmployees(limit, offset)
    : getEmployeesFromApi(limit, offset);
}

export async function getAllEmployees(): Promise<Employee[]> {
  const useMock = import.meta.env.VITE_USE_MOCK === "true";

  return useMock
    ? getAllMockEmployees()
    : getAllEmployeesFromApi();
}