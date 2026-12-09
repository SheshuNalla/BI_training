
import type {
  Employee,
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "../types/employee.types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL.replace(/\/$/, "");

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data;
}

export async function getEmployees(): Promise<Employee[]> {
  return request<Employee[]>("/api/employees");
}

export async function createEmployee(
  data: CreateEmployeeInput
): Promise<Employee> {
  return request<Employee>("/api/employees", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateEmployee(
  id: string,
  data: UpdateEmployeeInput
): Promise<Employee> {
  return request<Employee>(`/api/employees/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteEmployee(id: string): Promise<void> {
  await request<null>(`/api/employees/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
