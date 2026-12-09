import { z } from "zod";
export declare const createEmployeeSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    department: z.ZodString;
}, z.core.$strip>;
export declare const updateEmployeeSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    department: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const employeeIdSchema: z.ZodString;
export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
//# sourceMappingURL=employees.schema.d.ts.map