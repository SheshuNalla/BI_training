import { z } from "zod";

export const employeeSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  department: z.string().trim().min(2, "Department is required").max(100),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;