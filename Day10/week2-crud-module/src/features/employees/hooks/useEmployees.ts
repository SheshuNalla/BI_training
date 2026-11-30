import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../api/employees.api";

export const employeeKeys = {
  all: ["employees"] as const,
};

export function useEmployees() {
  return useQuery({
    queryKey: employeeKeys.all,
    queryFn: getEmployees,
  });
}