import { mockEmployees } from "./employees.mock";
import type {
  Employee,
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "../types/employee.types";

let employees = [...mockEmployees];

const delay = (ms = 400) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function getEmployees(): Promise<Employee[]> {
  await delay();
  return [...employees];
}

export async function createEmployee(
  data: CreateEmployeeInput
): Promise<Employee> {
  await delay();

  const newEmployee: Employee = {
    ...data,
    id: `EMP${String(Date.now()).slice(-6)}`,
  };

  employees = [newEmployee, ...employees];

  return newEmployee;
}

export async function updateEmployee(
  id: string,
  data: UpdateEmployeeInput
): Promise<Employee> {
  await delay();

  const index = employees.findIndex((employee) => employee.id === id);

  if (index === -1) {
    throw new Error("Employee not found");
  }

  employees[index] = {
    ...employees[index],
    ...data,
  };

  return employees[index];
}

export async function deleteEmployee(id: string): Promise<void> {
  await delay();

  const exists = employees.some((employee) => employee.id === id);

  if (!exists) {
    throw new Error("Employee not found");
  }

  employees = employees.filter((employee) => employee.id !== id);
}