
const employeeSchema = {
  type: "object",
  required: ["id", "name", "email", "department", "createdAt", "updatedAt"],
  properties: {
    id: { type: "string", format: "uuid" },
    name: { type: "string" },
    email: { type: "string", format: "email" },
    department: { type: "string" },
    createdAt: { type: "string", format: "date-time" },
    updatedAt: { type: "string", format: "date-time" },
  },
};

const successEmployeeSchema = {
  type: "object",
  required: ["success", "message", "data"],
  properties: {
    success: { type: "boolean", enum: [true] },
    message: { type: "string" },
    data: { $ref: "#/components/schemas/Employee" },
  },
};

const errorSchema = {
  type: "object",
  required: ["success", "message", "data"],
  properties: {
    success: { type: "boolean", enum: [false] },
    message: { type: "string" },
    data: { type: "object", nullable: true },
  },
};

export const employeeOpenApi = {
  tags: [
    {
      name: "Employees",
      description: "Employee resource operations",
    },
  ],

  components: {
    schemas: {
      Employee: employeeSchema,

      CreateEmployee: {
        type: "object",
        required: ["name", "email", "department"],
        properties: {
          name: { type: "string" },
          email: { type: "string", format: "email" },
          department: { type: "string" },
        },
      },

      UpdateEmployee: {
        type: "object",
        properties: {
          name: { type: "string" },
          email: { type: "string", format: "email" },
          department: { type: "string" },
        },
      },

      EmployeeListResponse: {
        type: "object",
        required: ["success", "message", "data"],
        properties: {
          success: { type: "boolean", enum: [true] },
          message: { type: "string" },
          data: {
            type: "array",
            items: { $ref: "#/components/schemas/Employee" },
          },
        },
      },

      EmployeeResponse: successEmployeeSchema,
      ErrorResponse: errorSchema,
    },
  },

  paths: {
    "/api/employees": {
      get: {
        tags: ["Employees"],
        summary: "Get all employees",
        responses: {
          "200": {
            description: "Employees retrieved successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/EmployeeListResponse",
                },
              },
            },
          },
        },
      },

      post: {
        tags: ["Employees"],
        summary: "Create employee",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateEmployee",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Employee created",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/EmployeeResponse",
                },
              },
            },
          },
          "400": {
            description: "Invalid employee data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    "/api/employees/{id}": {
      parameters: [
        {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string", format: "uuid" },
        },
      ],

      get: {
        tags: ["Employees"],
        summary: "Get employee by ID",
        responses: {
          "200": {
            description: "Employee retrieved",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/EmployeeResponse",
                },
              },
            },
          },
          "404": {
            description: "Employee not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },

      patch: {
        tags: ["Employees"],
        summary: "Update employee",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/UpdateEmployee",
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Employee updated",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/EmployeeResponse",
                },
              },
            },
          },
          "400": {
            description: "Invalid employee data",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "404": {
            description: "Employee not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },

      delete: {
        tags: ["Employees"],
        summary: "Delete employee",
        responses: {
          "200": {
            description: "Employee deleted",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/EmployeeResponse",
                },
              },
            },
          },
          "404": {
            description: "Employee not found",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
  },
};
