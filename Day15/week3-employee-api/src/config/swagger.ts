
import swaggerUi from "swagger-ui-express";
import type { OpenAPIV3 } from "openapi-types";

import { employeeOpenApi } from "../modules/employees/employees.openapi.js";

const swaggerDocument: OpenAPIV3.Document = {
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

  paths: employeeOpenApi.paths as OpenAPIV3.PathsObject,

  components: employeeOpenApi.components as OpenAPIV3.ComponentsObject,
};

export { swaggerUi, swaggerDocument };
