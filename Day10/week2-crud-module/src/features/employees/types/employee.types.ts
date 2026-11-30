export type EmployeeRole = "Admin" | "Manager" | "Employee";

export type EmployeeStatus = "Active" | "Inactive";

export type Department =
  | "Engineering"
  | "HR"
  | "Marketing"
  | "Finance"
  | "Design";

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: Department;
  role: EmployeeRole;
  status: EmployeeStatus;
  salary: number;
  joiningDate: string;
}

export type CreateEmployeeInput = Omit<Employee, "id">;

export type UpdateEmployeeInput = Partial<CreateEmployeeInput>;