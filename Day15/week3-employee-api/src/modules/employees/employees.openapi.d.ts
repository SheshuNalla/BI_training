export declare const employeeOpenApi: {
    tags: {
        name: string;
        description: string;
    }[];
    paths: {
        "/api/employees": {
            get: {
                tags: string[];
                summary: string;
                responses: {
                    "200": {
                        description: string;
                    };
                };
            };
            post: {
                tags: string[];
                summary: string;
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
                                    };
                                    email: {
                                        type: string;
                                        format: string;
                                    };
                                    department: {
                                        type: string;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    "201": {
                        description: string;
                    };
                    "400": {
                        description: string;
                    };
                };
            };
        };
        "/api/employees/{id}": {
            parameters: {
                name: string;
                in: string;
                required: boolean;
                schema: {
                    type: string;
                    format: string;
                };
            }[];
            get: {
                tags: string[];
                summary: string;
                responses: {
                    "200": {
                        description: string;
                    };
                    "404": {
                        description: string;
                    };
                };
            };
            patch: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                type: string;
                                properties: {
                                    name: {
                                        type: string;
                                    };
                                    email: {
                                        type: string;
                                        format: string;
                                    };
                                    department: {
                                        type: string;
                                    };
                                };
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                    };
                    "400": {
                        description: string;
                    };
                    "404": {
                        description: string;
                    };
                };
            };
            delete: {
                tags: string[];
                summary: string;
                responses: {
                    "200": {
                        description: string;
                    };
                    "404": {
                        description: string;
                    };
                };
            };
        };
    };
};
//# sourceMappingURL=employees.openapi.d.ts.map