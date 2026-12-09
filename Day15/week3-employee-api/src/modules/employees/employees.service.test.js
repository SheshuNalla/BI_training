import { describe, it, expect, vi, beforeEach, } from "vitest";
const { repository } = vi.hoisted(() => ({
    repository: {
        findAll: vi.fn(),
        findById: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
    },
}));
vi.mock("./employees.repository.js", () => ({
    employeeRepository: repository,
}));
vi.mock("../../utils/audit.js", () => ({
    writeAudit: vi.fn(),
}));
import { employeeService } from "./employees.service.js";
import { writeAudit } from "../../utils/audit.js";
const employee = {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    department: "Engineering",
    createdAt: new Date(),
    updatedAt: new Date(),
};
describe("Employee Service", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });
    it("should retrieve all employees", async () => {
        repository.findAll.mockResolvedValue([employee]);
        const result = await employeeService.getAllEmployees();
        expect(result).toHaveLength(1);
        expect(result[0]?.name).toBe("Rahul Sharma");
    });
    it("should retrieve employee by ID", async () => {
        repository.findById.mockResolvedValue(employee);
        const result = await employeeService.getEmployeeById(employee.id);
        expect(result).toEqual(employee);
    });
    it("should throw error when employee is missing", async () => {
        repository.findById.mockResolvedValue(null);
        await expect(employeeService.getEmployeeById(employee.id)).rejects.toMatchObject({
            message: "Employee not found",
            statusCode: 404,
        });
    });
    it("should create employee and write audit", async () => {
        repository.create.mockResolvedValue(employee);
        const result = await employeeService.createEmployee({
            name: employee.name,
            email: employee.email,
            department: employee.department,
        });
        expect(result).toEqual(employee);
        expect(writeAudit).toHaveBeenCalled();
    });
    it("should update employee", async () => {
        repository.findById.mockResolvedValue(employee);
        repository.update.mockResolvedValue({
            ...employee,
            department: "Technology",
        });
        const result = await employeeService.updateEmployee(employee.id, { department: "Technology" });
        expect(result.department).toBe("Technology");
        expect(writeAudit).toHaveBeenCalled();
    });
    it("should delete employee and write audit", async () => {
        repository.findById.mockResolvedValue(employee);
        repository.delete.mockResolvedValue(employee);
        const result = await employeeService.deleteEmployee(employee.id);
        expect(result).toEqual(employee);
        expect(writeAudit).toHaveBeenCalled();
    });
});
//# sourceMappingURL=employees.service.test.js.map