export const employeeOpenApi = {
    tags: [
        {
            name: "Employees",
            description: "Employee resource operations",
        },
    ],
    paths: {
        "/api/employees": {
            get: {
                tags: ["Employees"],
                summary: "Get all employees",
                responses: {
                    "200": {
                        description: "Employees retrieved successfully",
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
                                type: "object",
                                required: ["name", "email", "department"],
                                properties: {
                                    name: { type: "string" },
                                    email: { type: "string", format: "email" },
                                    department: { type: "string" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    "201": { description: "Employee created" },
                    "400": { description: "Invalid employee data" },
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
                    "200": { description: "Employee retrieved" },
                    "404": { description: "Employee not found" },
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
                                type: "object",
                                properties: {
                                    name: { type: "string" },
                                    email: { type: "string", format: "email" },
                                    department: { type: "string" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    "200": { description: "Employee updated" },
                    "400": { description: "Invalid employee data" },
                    "404": { description: "Employee not found" },
                },
            },
            delete: {
                tags: ["Employees"],
                summary: "Delete employee",
                responses: {
                    "200": { description: "Employee deleted" },
                    "404": { description: "Employee not found" },
                },
            },
        },
    },
};
//# sourceMappingURL=employees.openapi.js.map