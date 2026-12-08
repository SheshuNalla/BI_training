export const employeesOpenApi = {
    "/employees": {
        get: {
            summary: "List employees",
            responses: {
                "200": { description: "Employees retrieved successfully" },
            },
        },
        post: {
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
                "201": { description: "Employee created successfully" },
            },
        },
    },
    "/employees/{id}": {
        get: { summary: "Get employee by ID" },
        patch: { summary: "Update employee" },
        delete: { summary: "Delete employee" },
    },
};
//# sourceMappingURL=employees.openapi.js.map