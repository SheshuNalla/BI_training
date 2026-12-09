import swaggerUi from "swagger-ui-express";
import { employeeOpenApi } from "../modules/employees/employees.openapi.js";
const swaggerDocument = {
    openapi: "3.0.3",
    info: {
        title: "Employee REST API",
        version: "1.0.0",
        description: "Employee resource management API",
    },
    servers: [
        {
            url: "http://localhost:3000",
        },
    ],
    tags: employeeOpenApi.tags,
    paths: employeeOpenApi.paths,
};
export { swaggerUi, swaggerDocument };
//# sourceMappingURL=swagger.js.map