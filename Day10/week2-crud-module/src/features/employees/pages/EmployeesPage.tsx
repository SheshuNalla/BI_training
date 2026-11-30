
import { useState } from "react";
import { Users, UserPlus } from "lucide-react";
import { useAuth } from "@/features/auth";
import { useEmployees } from "../hooks/useEmployees";
import { useEmployeeMutations } from "../hooks/useEmployeeMutations";

import { toast } from "sonner";

import { EmployeeTable } from "../components/employee-table";
import { EmployeeDialog } from "../components/employee-dialog";

import type { Employee } from "../types/employee.types";
import type { EmployeeFormValues } from "../schemas/employee.schema";

import { Button } from "@/components/ui/button";

export default function EmployeesPage() {

  

  const { can } = useAuth();

  const canCreate = can("employee:create");
  const canEdit = can("employee:update");
  const canDelete = can("employee:delete");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const {
    data: employees = [],
    isLoading,
    isError,
    error,
  } = useEmployees();

  const {
    createMutation,
    updateMutation,
    deleteMutation,
  } = useEmployeeMutations();

  const handleSubmit = async (data: EmployeeFormValues) => {
    try {
      if (selectedEmployee) {
        await updateMutation.mutateAsync({
          id: selectedEmployee.id,
          data,
        });
      } else {
        await createMutation.mutateAsync(data);
      }

      setDialogOpen(false);
      setSelectedEmployee(null);
    } catch {
      // Mutation hook already displays the error toast.
    }
  };

  const handleAdd = () => {
  if (!canCreate) {
    toast.error("You don't have permission to create employees");
    return;
  }

  setSelectedEmployee(null);
  setDialogOpen(true);
};

const handleEdit = (employee: Employee) => {
  if (!canEdit) {
    toast.error("You don't have permission to edit employees");
    return;
  }

  setSelectedEmployee(employee);
  setDialogOpen(true);
};

const handleDelete = (employee: Employee) => {
  if (!canDelete) {
    toast.error("You don't have permission to delete employees");
    return;
  }

  const confirmed = window.confirm(
    `Are you sure you want to delete ${employee.name}?`
  );

  if (confirmed) {
    deleteMutation.mutate(employee.id);
  }
};

  if (isLoading) {
    return (
      <div className="p-8 text-muted-foreground">
        Loading employees...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 text-destructive">
        Failed to load employees: {error.message}
      </div>
    );
  }

  const isSubmitting =
    createMutation.isPending || updateMutation.isPending;

  return (
    <main className="min-h-screen bg-muted/30 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary p-3 text-primary-foreground">
              <Users className="h-6 w-6" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Employee Management
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage your organization's employees.
              </p>
            </div>
          </div>

          {canCreate && (
            <Button onClick={handleAdd}>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Employee
            </Button>
          )}
        </div>

        {/* Employee Table */}
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">
              All Employees
            </h2>
            <p className="text-sm text-muted-foreground">
              View, search and manage employee records.
            </p>
          </div>

          <EmployeeTable
            data={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
            canEdit={canEdit}
            canDelete={canDelete}
          />
        </div>

        {(canCreate || canEdit) && (
          <EmployeeDialog
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            employee={selectedEmployee}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        )}

      </div>
    </main>
  );
}
