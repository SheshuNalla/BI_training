import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import type { Employee } from "../types/employee";

interface Pagination {
  pageIndex: number;
  pageSize: number;
}

export function useEmployees(pagination: Pagination) {
  const [data, setData] = useState<Employee[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEmployees() {
      try {
        setIsLoading(true);
        setError(null);

        const limit = pagination.pageSize;
        const offset = pagination.pageIndex * limit;

        const response = await getEmployees(limit, offset);

        setData(response.data);
        setTotal(response.total);
      } catch {
        setError("Failed to load employees.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchEmployees();
  }, [pagination.pageIndex, pagination.pageSize]);

  return { data, total, isLoading, error };
}