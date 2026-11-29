import { useEffect, useState } from "react";
import { getAllEmployees } from "../api/employeeApi";
import type { Employee } from "../types/employee";

export function useAllEmployees() {
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    getAllEmployees()
      .then(setEmployees)
      .catch((error) => console.error("Failed to load employees:", error));
  }, []);

  return employees;
}