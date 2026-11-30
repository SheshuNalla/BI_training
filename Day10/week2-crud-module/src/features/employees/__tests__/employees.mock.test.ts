
import { describe, it, expect } from "vitest";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employees.api";

describe("Employee CRUD API", () => {
  it("should fetch all employees", async () => {
    const employees = await getEmployees();

    expect(employees).toHaveLength(10);
    expect(employees[0].id).toBe("EMP001");
  });

  it("should create a new employee", async () => {
    const newEmployee = await createEmployee({
      name: "Test Employee",
      email: "test@example.com",
      department: "Engineering",
      role: "Employee",
      status: "Active",
      salary: 50000,
      joiningDate: "2024-01-01",
    });

    expect(newEmployee.name).toBe("Test Employee");
    expect(newEmployee.id).toBeDefined();
  });

  it("should update an existing employee", async () => {
    const updated = await updateEmployee("EMP001", {
      name: "Updated Employee",
    });

    expect(updated.name).toBe("Updated Employee");
  });

  it("should throw an error when updating a missing employee", async () => {
    await expect(
      updateEmployee("INVALID", { name: "Unknown" })
    ).rejects.toThrow("Employee not found");
  });

  it("should delete an employee", async () => {
    await deleteEmployee("EMP002");

    const employees = await getEmployees();

    expect(employees.some((employee) => employee.id === "EMP002")).toBe(false);
  });

  it("should throw an error when deleting a missing employee", async () => {
    await expect(deleteEmployee("INVALID")).rejects.toThrow(
      "Employee not found"
    );
  });
});
