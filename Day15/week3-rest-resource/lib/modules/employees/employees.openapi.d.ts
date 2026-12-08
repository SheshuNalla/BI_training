export declare const employeesOpenApi: {
    "/employees": {
        get: {
            summary: string;
            responses: {
                "200": {
                    description: string;
                };
            };
        };
        post: {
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
            };
        };
    };
    "/employees/{id}": {
        get: {
            summary: string;
        };
        patch: {
            summary: string;
        };
        delete: {
            summary: string;
        };
    };
};
