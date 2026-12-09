export declare const employeesOpenApi: {
    "/employees": {
        get: {
            tags: string[];
            summary: string;
            description: string;
            security: {
                bearerAuth: never[];
            }[];
            responses: {
                "200": {
                    description: string;
                    content: {
                        "application/json": {
                            schema: {
                                properties: {
                                    data: {
                                        type: string;
                                        items: {
                                            $ref: string;
                                        };
                                    };
                                    success: {
                                        type: string;
                                        example: boolean;
                                    };
                                };
                                type: string;
                                required: string[];
                            };
                        };
                    };
                };
                "401": {
                    description: string;
                };
                "403": {
                    description: string;
                };
                "500": {
                    description: string;
                };
            };
        };
        post: {
            tags: string[];
            summary: string;
            description: string;
            security: {
                bearerAuth: never[];
            }[];
            requestBody: {
                required: boolean;
                content: {
                    "application/json": {
                        schema: {
                            type: string;
                            required: string[];
                            properties: {
                                name: {
                                    type: string;
                                    minLength: number;
                                    maxLength: number;
                                };
                                email: {
                                    type: string;
                                    format: string;
                                    maxLength: number;
                                };
                                department: {
                                    type: string;
                                    minLength: number;
                                    maxLength: number;
                                };
                            };
                        };
                    };
                };
            };
            responses: {
                "201": {
                    description: string;
                    content: {
                        "application/json": {
                            schema: {
                                properties: {
                                    data: {
                                        $ref: string;
                                    };
                                    success: {
                                        type: string;
                                        example: boolean;
                                    };
                                };
                                type: string;
                                required: string[];
                            };
                        };
                    };
                };
                "400": {
                    description: string;
                };
                "401": {
                    description: string;
                };
                "403": {
                    description: string;
                };
                "409": {
                    description: string;
                };
                "500": {
                    description: string;
                };
            };
        };
    };
    "/employees/{id}": {
        parameters: {
            name: string;
            in: string;
            required: boolean;
            description: string;
            schema: {
                type: string;
                format: string;
            };
        }[];
        get: {
            tags: string[];
            summary: string;
            security: {
                bearerAuth: never[];
            }[];
            responses: {
                "200": {
                    description: string;
                    content: {
                        "application/json": {
                            schema: {
                                properties: {
                                    data: {
                                        $ref: string;
                                    };
                                    success: {
                                        type: string;
                                        example: boolean;
                                    };
                                };
                                type: string;
                                required: string[];
                            };
                        };
                    };
                };
                "400": {
                    description: string;
                };
                "401": {
                    description: string;
                };
                "403": {
                    description: string;
                };
                "404": {
                    description: string;
                };
                "500": {
                    description: string;
                };
            };
        };
        patch: {
            tags: string[];
            summary: string;
            security: {
                bearerAuth: never[];
            }[];
            requestBody: {
                required: boolean;
                content: {
                    "application/json": {
                        schema: {
                            type: string;
                            minProperties: number;
                            properties: {
                                name: {
                                    type: string;
                                    minLength: number;
                                    maxLength: number;
                                };
                                email: {
                                    type: string;
                                    format: string;
                                    maxLength: number;
                                };
                                department: {
                                    type: string;
                                    minLength: number;
                                    maxLength: number;
                                };
                            };
                        };
                    };
                };
            };
            responses: {
                "200": {
                    description: string;
                    content: {
                        "application/json": {
                            schema: {
                                properties: {
                                    data: {
                                        $ref: string;
                                    };
                                    success: {
                                        type: string;
                                        example: boolean;
                                    };
                                };
                                type: string;
                                required: string[];
                            };
                        };
                    };
                };
                "400": {
                    description: string;
                };
                "401": {
                    description: string;
                };
                "403": {
                    description: string;
                };
                "404": {
                    description: string;
                };
                "409": {
                    description: string;
                };
                "500": {
                    description: string;
                };
            };
        };
        delete: {
            tags: string[];
            summary: string;
            security: {
                bearerAuth: never[];
            }[];
            responses: {
                "200": {
                    description: string;
                    content: {
                        "application/json": {
                            schema: {
                                properties: {
                                    data: {
                                        $ref: string;
                                    };
                                    success: {
                                        type: string;
                                        example: boolean;
                                    };
                                };
                                type: string;
                                required: string[];
                            };
                        };
                    };
                };
                "400": {
                    description: string;
                };
                "401": {
                    description: string;
                };
                "403": {
                    description: string;
                };
                "404": {
                    description: string;
                };
                "500": {
                    description: string;
                };
            };
        };
    };
};
export declare const openApiDocument: {
    openapi: string;
    info: {
        title: string;
        version: string;
        description: string;
    };
    servers: {
        url: string;
        description: string;
    }[];
    components: {
        securitySchemes: {
            bearerAuth: {
                type: string;
                scheme: string;
                bearerFormat: string;
            };
        };
        schemas: {
            Employee: {
                type: string;
                required: string[];
                properties: {
                    id: {
                        type: string;
                        format: string;
                    };
                    name: {
                        type: string;
                        minLength: number;
                        maxLength: number;
                    };
                    email: {
                        type: string;
                        format: string;
                        maxLength: number;
                    };
                    department: {
                        type: string;
                        minLength: number;
                        maxLength: number;
                    };
                    createdAt: {
                        type: string;
                        format: string;
                    };
                    updatedAt: {
                        type: string;
                        format: string;
                    };
                };
            };
            ErrorResponse: {
                type: string;
                required: string[];
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    error: {
                        type: string;
                        required: string[];
                        properties: {
                            code: {
                                type: string;
                            };
                            message: {
                                type: string;
                            };
                            details: {
                                type: string;
                                items: {
                                    type: string;
                                };
                            };
                        };
                    };
                };
            };
        };
    };
    paths: {
        "/employees": {
            get: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        data: {
                                            type: string;
                                            items: {
                                                $ref: string;
                                            };
                                        };
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                    type: string;
                                    required: string[];
                                };
                            };
                        };
                    };
                    "401": {
                        description: string;
                    };
                    "403": {
                        description: string;
                    };
                    "500": {
                        description: string;
                    };
                };
            };
            post: {
                tags: string[];
                summary: string;
                description: string;
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                type: string;
                                required: string[];
                                properties: {
                                    name: {
                                        type: string;
                                        minLength: number;
                                        maxLength: number;
                                    };
                                    email: {
                                        type: string;
                                        format: string;
                                        maxLength: number;
                                    };
                                    department: {
                                        type: string;
                                        minLength: number;
                                        maxLength: number;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    "201": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        data: {
                                            $ref: string;
                                        };
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                    type: string;
                                    required: string[];
                                };
                            };
                        };
                    };
                    "400": {
                        description: string;
                    };
                    "401": {
                        description: string;
                    };
                    "403": {
                        description: string;
                    };
                    "409": {
                        description: string;
                    };
                    "500": {
                        description: string;
                    };
                };
            };
        };
        "/employees/{id}": {
            parameters: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                    format: string;
                };
            }[];
            get: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        data: {
                                            $ref: string;
                                        };
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                    type: string;
                                    required: string[];
                                };
                            };
                        };
                    };
                    "400": {
                        description: string;
                    };
                    "401": {
                        description: string;
                    };
                    "403": {
                        description: string;
                    };
                    "404": {
                        description: string;
                    };
                    "500": {
                        description: string;
                    };
                };
            };
            patch: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                type: string;
                                minProperties: number;
                                properties: {
                                    name: {
                                        type: string;
                                        minLength: number;
                                        maxLength: number;
                                    };
                                    email: {
                                        type: string;
                                        format: string;
                                        maxLength: number;
                                    };
                                    department: {
                                        type: string;
                                        minLength: number;
                                        maxLength: number;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        data: {
                                            $ref: string;
                                        };
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                    type: string;
                                    required: string[];
                                };
                            };
                        };
                    };
                    "400": {
                        description: string;
                    };
                    "401": {
                        description: string;
                    };
                    "403": {
                        description: string;
                    };
                    "404": {
                        description: string;
                    };
                    "409": {
                        description: string;
                    };
                    "500": {
                        description: string;
                    };
                };
            };
            delete: {
                tags: string[];
                summary: string;
                security: {
                    bearerAuth: never[];
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        data: {
                                            $ref: string;
                                        };
                                        success: {
                                            type: string;
                                            example: boolean;
                                        };
                                    };
                                    type: string;
                                    required: string[];
                                };
                            };
                        };
                    };
                    "400": {
                        description: string;
                    };
                    "401": {
                        description: string;
                    };
                    "403": {
                        description: string;
                    };
                    "404": {
                        description: string;
                    };
                    "500": {
                        description: string;
                    };
                };
            };
        };
    };
};
