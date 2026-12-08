import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Employee } from "../../db/schema/index.js";
import { createEmployeeService } from "./employees.service.js";

const tenantId = "11111111-1111-4111-8111-111111111111";
const employeeId = "22222222-2222-4222-8222-222222222222";
const actorId = "admin-user-1";

const employee: Employee = {
  id: employeeId,
  tenantId,
  name: "John Doe",
  email: "john@example.com",
  department: "Engineering",
  createdAt: new Date(),
  updatedAt: new Date(),
};

const repository = {
  findAll: vi.fn(),
  findById: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
};

const audit = vi.fn();

const service = createEmployeeService(
  repository as unknown as Parameters<typeof createEmployeeService>[0],
  audit as unknown as Parameters<typeof createEmployeeService>[1]
);

beforeEach(() => {
  vi.resetAllMocks();
});

describe("Employee Service", () => {
  it("should fetch all employees", async () => {
    repository.findAll.mockResolvedValue([employee]);

    const result = await service.getAll(tenantId);

    expect(result).toEqual([employee]);
    expect(repository.findAll).toHaveBeenCalledWith(tenantId);
  });

  it("should fetch an employee by ID", async () => {
    repository.findById.mockResolvedValue([employee]);

    const result = await service.getById(tenantId, employeeId);

    expect(result).toEqual(employee);
  });

  it("should throw an error when employee is missing", async () => {
    repository.findById.mockResolvedValue([]);

    await expect(
      service.getById(tenantId, employeeId)
    ).rejects.toMatchObject({
      statusCode: 404,
      code: "EMPLOYEE_NOT_FOUND",
    });
  });

  it("should create an employee and write an audit log", async () => {
    repository.create.mockResolvedValue([employee]);
    audit.mockResolvedValue(undefined);

    const result = await service.create(
      {
        tenantId,
        name: employee.name,
        email: employee.email,
        department: employee.department,
      },
      actorId
    );

    expect(result).toEqual(employee);
    expect(audit).toHaveBeenCalledWith(
      expect.objectContaining({
        tenantId,
        actorId,
        action: "employee.created",
        resourceId: employeeId,
      })
    );
  });

  it("should update an employee and write an audit log", async () => {
    repository.update.mockResolvedValue([employee]);
    audit.mockResolvedValue(undefined);

    const result = await service.update(
      tenantId,
      employeeId,
      { department: "Sales" },
      actorId
    );

    expect(result).toEqual(employee);
    expect(audit).toHaveBeenCalledWith(
      expect.objectContaining({
        action: "employee.updated",
        resourceId: employeeId,
      })
    );
  });

  it("should delete an employee and write an audit log", async () => {
    repository.delete.mockResolvedValue([employee]);
    audit.mockResolvedValue(undefined);

    const result = await service.delete(
      tenantId,
      employeeId,
      actorId
    );

    expect(result).toEqual(employee);
    expect(audit).toHaveBeenCalledWith(
      expect.objectContaining({
        action: "employee.deleted",
        resourceId: employeeId,
      })
    );
  });

  it("should throw an error when deleting a missing employee", async () => {
    repository.delete.mockResolvedValue([]);

    await expect(
      service.delete(tenantId, employeeId, actorId)
    ).rejects.toMatchObject({
      statusCode: 404,
      code: "EMPLOYEE_NOT_FOUND",
    });

    expect(audit).not.toHaveBeenCalled();
  });
});
