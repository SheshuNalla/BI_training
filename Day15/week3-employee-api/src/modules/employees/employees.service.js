import { employeeRepository } from "./employees.repository.js";
import { AppError } from "../../utils/app-error.js";
import { writeAudit } from "../../utils/audit.js";
export const employeeService = {
    async getAllEmployees() {
        return employeeRepository.findAll();
    },
    async getEmployeeById(id) {
        const employee = await employeeRepository.findById(id);
        if (!employee) {
            throw new AppError("Employee not found", 404);
        }
        return employee;
    },
    async createEmployee(data) {
        const employee = await employeeRepository.create(data);
        if (!employee) {
            throw new AppError("Employee creation failed", 500);
        }
        writeAudit({
            action: "CREATE",
            resource: "employee",
            resourceId: employee.id,
            timestamp: new Date().toISOString(),
        });
        return employee;
    },
    async updateEmployee(id, data) {
        const existing = await employeeRepository.findById(id);
        if (!existing) {
            throw new AppError("Employee not found", 404);
        }
        const employee = await employeeRepository.update(id, data);
        if (!employee) {
            throw new AppError("Employee not found", 404);
        }
        writeAudit({
            action: "UPDATE",
            resource: "employee",
            resourceId: employee.id,
            timestamp: new Date().toISOString(),
        });
        return employee;
    },
    async deleteEmployee(id) {
        const employee = await employeeRepository.findById(id);
        if (!employee) {
            throw new AppError("Employee not found", 404);
        }
        const deleted = await employeeRepository.delete(id);
        if (!deleted) {
            throw new AppError("Employee not found", 404);
        }
        writeAudit({
            action: "DELETE",
            resource: "employee",
            resourceId: deleted.id,
            timestamp: new Date().toISOString(),
        });
        return deleted;
    },
};
//# sourceMappingURL=employees.service.js.map