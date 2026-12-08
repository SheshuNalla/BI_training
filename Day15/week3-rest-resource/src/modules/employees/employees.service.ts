import { employeeRepository } from "./employees.repository.js";
import { writeAudit } from "../../utils/write-audit.js";
import { AppError } from "../../utils/app-error.js";

export function createEmployeeService(
  repository = employeeRepository,
  audit = writeAudit
) {
  return {
    getAll: (tenantId: string) => repository.findAll(tenantId),

    async getById(tenantId: string, id: string) {
      const [employee] = await repository.findById(tenantId, id);

      if (!employee) {
        throw new AppError("Employee not found", 404, "EMPLOYEE_NOT_FOUND");
      }

      return employee;
    },

    async create(
      data: {
        tenantId: string;
        name: string;
        email: string;
        department: string;
      },
      actorId: string
    ) {
      const [employee] = await repository.create(data);

      if (!employee) {
        throw new AppError("Employee creation failed");
      }

      await audit({
        tenantId: data.tenantId,
        actorId,
        action: "employee.created",
        resource: "employee",
        resourceId: employee.id,
        metadata: {
          changedFields: ["name", "email", "department"],
        },
      });

      return employee;
    },

    async update(
      tenantId: string,
      id: string,
      data: {
        name?: string;
        email?: string;
        department?: string;
      },
      actorId: string
    ) {
      const [employee] = await repository.update(tenantId, id, data);

      if (!employee) {
        throw new AppError("Employee not found", 404, "EMPLOYEE_NOT_FOUND");
      }

      await audit({
        tenantId,
        actorId,
        action: "employee.updated",
        resource: "employee",
        resourceId: employee.id,
        metadata: { changedFields: Object.keys(data) },
      });

      return employee;
    },

    async delete(tenantId: string, id: string, actorId: string) {
      const [employee] = await repository.delete(tenantId, id);

      if (!employee) {
        throw new AppError("Employee not found", 404, "EMPLOYEE_NOT_FOUND");
      }

      await audit({
        tenantId,
        actorId,
        action: "employee.deleted",
        resource: "employee",
        resourceId: employee.id,
      });

      return employee;
    },
  };
}

export const employeeService = createEmployeeService();
