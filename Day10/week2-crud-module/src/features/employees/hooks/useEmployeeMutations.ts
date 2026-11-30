import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employees.api";

import { employeeKeys } from "./useEmployees";

import type {
  CreateEmployeeInput,
  UpdateEmployeeInput,
} from "../types/employee.types";

export function useEmployeeMutations() {
  const queryClient = useQueryClient();

  const refreshEmployees = () =>
    queryClient.invalidateQueries({
      queryKey: employeeKeys.all,
    });

  const createMutation = useMutation({
    mutationFn: (data: CreateEmployeeInput) => createEmployee(data),
    onSuccess: async () => {
      await refreshEmployees();
      toast.success("Employee created successfully");
    },
    onError: () => toast.error("Failed to create employee"),
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateEmployeeInput;
    }) => updateEmployee(id, data),
    onSuccess: async () => {
      await refreshEmployees();
      toast.success("Employee updated successfully");
    },
    onError: () => toast.error("Failed to update employee"),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteEmployee,
    onSuccess: async () => {
      await refreshEmployees();
      toast.success("Employee deleted successfully");
    },
    onError: () => toast.error("Failed to delete employee"),
  });

  return {
    createMutation,
    updateMutation,
    deleteMutation,
  };
}