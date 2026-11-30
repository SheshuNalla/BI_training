
import { z } from "zod";

export const employeeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address"),

  department: z.enum([
    "Engineering",
    "HR",
    "Marketing",
    "Finance",
    "Design",
  ]),

  role: z.enum(["Admin", "Manager", "Employee"]),

  status: z.enum(["Active", "Inactive"]),

  salary: z
    .number()
    .positive("Salary must be greater than zero"),

  joiningDate: z
    .string()
    .min(1, "Joining date is required"),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;
