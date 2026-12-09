
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from "vitest";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employees.api";

const employee = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  name: "Test Employee",
  email: "test@example.com",
  department: "Engineering",
  createdAt: "2026-12-09T10:00:00.000Z",
  updatedAt: "2026-12-09T10:00:00.000Z",
};

const successResponse = (data: unknown) =>
  new Response(
    JSON.stringify({
      success: true,
      message: "Success",
      data,
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );

const errorResponse = (message: string) =>
  new Response(
    JSON.stringify({
      success: false,
      message,
      data: null,
    }),
    {
      status: 404,
      headers: { "Content-Type": "application/json" },
    }
  );

describe("Employee CRUD API", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("should fetch all employees", async () => {
    fetchMock.mockResolvedValueOnce(
      successResponse([employee])
    );

    const employees = await getEmployees();

    expect(employees).toHaveLength(1);
    expect(employees[0].id).toBe(employee.id);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/employees"),
      expect.any(Object)
    );
  });

  it("should create a new employee", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          message: "Employee created",
          data: employee,
        }),
        { status: 201 }
      )
    );

    const newEmployee = await createEmployee({
      name: "Test Employee",
      email: "test@example.com",
      department: "Engineering",
    });

    expect(newEmployee.name).toBe("Test Employee");

    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: "POST",
      body: JSON.stringify({
        name: "Test Employee",
        email: "test@example.com",
        department: "Engineering",
      }),
    });
  });

  it("should update an existing employee", async () => {
    fetchMock.mockResolvedValueOnce(
      successResponse({
        ...employee,
        name: "Updated Employee",
      })
    );

    const updated = await updateEmployee(employee.id, {
      name: "Updated Employee",
    });

    expect(updated.name).toBe("Updated Employee");
    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: "PATCH",
    });
  });

  it("should throw an error when updating a missing employee", async () => {
    fetchMock.mockResolvedValueOnce(
      errorResponse("Employee not found")
    );

    await expect(
      updateEmployee("invalid-id", { name: "Unknown" })
    ).rejects.toThrow("Employee not found");
  });

  it("should delete an employee", async () => {
    fetchMock.mockResolvedValueOnce(
      successResponse(null)
    );

    await expect(deleteEmployee(employee.id)).resolves.toBeUndefined();

    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: "DELETE",
    });
  });

  it("should throw an error when deleting a missing employee", async () => {
    fetchMock.mockResolvedValueOnce(
      errorResponse("Employee not found")
    );

    await expect(
      deleteEmployee("invalid-id")
    ).rejects.toThrow("Employee not found");
  });
});
