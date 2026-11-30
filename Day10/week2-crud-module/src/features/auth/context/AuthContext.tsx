import type { ReactNode } from "react";
import { AuthContext } from "./auth-context";
import type {
  AuthUser,
  Permission,
  UserRole,
} from "../types/auth.types";

const mockUser: AuthUser = {
  id: "USER001",
  name: "Demo Admin",
  role: "Manager",
};

const rolePermissions: Record<UserRole, Permission[]> = {
  Admin: [
    "employee:create",
    "employee:update",
    "employee:delete",
  ],
  Manager: [
    "employee:create",
    "employee:update",
  ],
  Employee: [],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const can = (permission: Permission) =>
    rolePermissions[mockUser.role].includes(permission);

  return (
    <AuthContext.Provider value={{ user: mockUser, can }}>
      {children}
    </AuthContext.Provider>
  );
}