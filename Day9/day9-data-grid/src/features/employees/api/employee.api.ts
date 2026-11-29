import axios from "axios";
import type { EmployeeResponse } from "./employee.mock";
import type {Employee} from "../types/employee";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export async function getEmployeesFromApi(
  limit: number,
  offset: number
): Promise<EmployeeResponse> {
  const response = await api.get<EmployeeResponse>("/employees", {
    params: {
      limit,
      offset,
    },
  });

  return response.data;
}

export async function getAllEmployeesFromApi(): Promise<Employee[]> {
  const response = await api.get<Employee[]>("/employees");
  return response.data;
}