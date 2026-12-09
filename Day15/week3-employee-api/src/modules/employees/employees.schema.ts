
import { z } from "zod";

export const createEmployeeSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(255),
  department: z.string().min(2).max(100),
});

export const updateEmployeeSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().max(255).optional(),
  department: z.string().min(2).max(100).optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field is required" }
);

export const employeeIdSchema = z.string().uuid();

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
