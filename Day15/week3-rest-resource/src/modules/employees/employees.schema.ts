
import { z } from "zod";

export const createEmployeeSchema = z.object({
  name: z.string().min(1).max(150),
  email: z.string().email().max(255),
  department: z.string().min(1).max(100),
});

export const updateEmployeeSchema = createEmployeeSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export const employeeIdSchema = z.object({
  id: z.string().uuid(),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
