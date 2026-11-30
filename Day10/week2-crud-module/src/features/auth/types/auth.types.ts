
export type UserRole = "Admin" | "Manager" | "Employee";

export type Permission =
  | "employee:create"
  | "employee:update"
  | "employee:delete";

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
}
