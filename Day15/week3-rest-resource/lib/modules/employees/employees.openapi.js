const employeeSchema = {
    type: "object",
    required: [
        "id",
        "name",
        "email",
        "department",
        "createdAt",
        "updatedAt",
    ],
    properties: {
        id: {
            type: "string",
            format: "uuid",
        },
        name: {
            type: "string",
            minLength: 1,
            maxLength: 150,
        },
        email: {
            type: "string",
            format: "email",
            maxLength: 255,
        },
        department: {
            type: "string",
            minLength: 1,
            maxLength: 100,
        },
        createdAt: {
            type: "string",
            format: "date-time",
        },
        updatedAt: {
            type: "string",
            format: "date-time",
        },
    },
};
const successResponse = {
    type: "object",
    required: ["success", "data"],
    properties: {
        success: {
            type: "boolean",
            example: true,
        },
        data: {},
    },
};
const errorResponse = {
    type: "object",
    required: ["success", "error"],
    properties: {
        success: {
            type: "boolean",
            example: false,
        },
        error: {
            type: "object",
            required: ["code", "message"],
            properties: {
                code: {
                    type: "string",
                },
                message: {
                    type: "string",
                },
                details: {
                    type: "array",
                    items: {
                        type: "object",
                    },
                },
            },
        },
    },
};
export const employeesOpenApi = {
    "/employees": {
        get: {
            tags: ["Employees"],
            summary: "List employees",
            description: "Returns employees belonging to the authenticated tenant.",
            security: [{ bearerAuth: [] }],
            responses: {
                "200": {
                    description: "Employees retrieved successfully",
                    content: {
                        "application/json": {
                            schema: {
                                ...successResponse,
                                properties: {
                                    ...successResponse.properties,
                                    data: {
                                        type: "array",
                                        items: {
                                            $ref: "#/components/schemas/Employee",
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                "401": {
                    description: "Authentication required or token invalid",
                },
                "403": {
                    description: "Valid tenant context required",
                },
                "500": {
                    description: "Internal server error",
                },
            },
        },
        post: {
            tags: ["Employees"],
            summary: "Create employee",
            description: "Creates an employee under the authenticated tenant.",
            security: [{ bearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            required: ["name", "email", "department"],
                            properties: {
                                name: {
                                    type: "string",
                                    minLength: 1,
                                    maxLength: 150,
                                },
                                email: {
                                    type: "string",
                                    format: "email",
                                    maxLength: 255,
                                },
                                department: {
                                    type: "string",
                                    minLength: 1,
                                    maxLength: 100,
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "201": {
                    description: "Employee created successfully",
                    content: {
                        "application/json": {
                            schema: {
                                ...successResponse,
                                properties: {
                                    ...successResponse.properties,
                                    data: {
                                        $ref: "#/components/schemas/Employee",
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description: "Validation error",
                },
                "401": {
                    description: "Authentication required or token invalid",
                },
                "403": {
                    description: "Valid tenant context required",
                },
                "409": {
                    description: "Duplicate employee record",
                },
                "500": {
                    description: "Internal server error",
                },
            },
        },
    },
    "/employees/{id}": {
        parameters: [
            {
                name: "id",
                in: "path",
                required: true,
                description: "Employee UUID",
                schema: {
                    type: "string",
                    format: "uuid",
                },
            },
        ],
        get: {
            tags: ["Employees"],
            summary: "Get employee by ID",
            security: [{ bearerAuth: [] }],
            responses: {
                "200": {
                    description: "Employee retrieved successfully",
                    content: {
                        "application/json": {
                            schema: {
                                ...successResponse,
                                properties: {
                                    ...successResponse.properties,
                                    data: {
                                        $ref: "#/components/schemas/Employee",
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description: "Invalid employee UUID",
                },
                "401": {
                    description: "Authentication required or token invalid",
                },
                "403": {
                    description: "Valid tenant context required",
                },
                "404": {
                    description: "Employee not found",
                },
                "500": {
                    description: "Internal server error",
                },
            },
        },
        patch: {
            tags: ["Employees"],
            summary: "Update employee",
            security: [{ bearerAuth: [] }],
            requestBody: {
                required: true,
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            minProperties: 1,
                            properties: {
                                name: {
                                    type: "string",
                                    minLength: 1,
                                    maxLength: 150,
                                },
                                email: {
                                    type: "string",
                                    format: "email",
                                    maxLength: 255,
                                },
                                department: {
                                    type: "string",
                                    minLength: 1,
                                    maxLength: 100,
                                },
                            },
                        },
                    },
                },
            },
            responses: {
                "200": {
                    description: "Employee updated successfully",
                    content: {
                        "application/json": {
                            schema: {
                                ...successResponse,
                                properties: {
                                    ...successResponse.properties,
                                    data: {
                                        $ref: "#/components/schemas/Employee",
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description: "Invalid UUID or validation error",
                },
                "401": {
                    description: "Authentication required or token invalid",
                },
                "403": {
                    description: "Valid tenant context required",
                },
                "404": {
                    description: "Employee not found",
                },
                "409": {
                    description: "Duplicate employee record",
                },
                "500": {
                    description: "Internal server error",
                },
            },
        },
        delete: {
            tags: ["Employees"],
            summary: "Delete employee",
            security: [{ bearerAuth: [] }],
            responses: {
                "200": {
                    description: "Employee deleted successfully",
                    content: {
                        "application/json": {
                            schema: {
                                ...successResponse,
                                properties: {
                                    ...successResponse.properties,
                                    data: {
                                        $ref: "#/components/schemas/Employee",
                                    },
                                },
                            },
                        },
                    },
                },
                "400": {
                    description: "Invalid employee UUID",
                },
                "401": {
                    description: "Authentication required or token invalid",
                },
                "403": {
                    description: "Valid tenant context required",
                },
                "404": {
                    description: "Employee not found",
                },
                "500": {
                    description: "Internal server error",
                },
            },
        },
    },
};
export const openApiDocument = {
    openapi: "3.0.3",
    info: {
        title: "Week 3 REST Resource API",
        version: "1.0.0",
        description: "Employee REST API with Firebase authentication and tenant isolation.",
    },
    servers: [
        {
            url: ".",
            description: "Current API server",
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "Firebase ID Token",
            },
        },
        schemas: {
            Employee: employeeSchema,
            ErrorResponse: errorResponse,
        },
    },
    paths: employeesOpenApi,
};
//# sourceMappingURL=employees.openapi.js.map