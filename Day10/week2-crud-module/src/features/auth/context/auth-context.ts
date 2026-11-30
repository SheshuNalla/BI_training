import { createContext } from "react";
import type {
  AuthUser,
  Permission,
} from "../types/auth.types";

interface AuthContextValue {
  user: AuthUser;
  can: (permission: Permission) => boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);