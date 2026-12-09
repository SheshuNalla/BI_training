import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { openApiDocument } from "./modules/employees/employees.openapi.js";
import employeeRoutes from "./modules/employees/employees.routes.js";
import { verifyFirebaseToken } from "./middleware/verify-firebase-token.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { errorHandler } from "./middleware/error-handler.js";
const app = express();
app.use(cors());
app.use(express.json());
app.get("/openapi.json", (_req, res) => {
    res.json(openApiDocument);
});
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));
app.get("/health", (_req, res) => {
    res.json({
        success: true,
        data: { message: "API is running" },
    });
});
app.use("/employees", verifyFirebaseToken, employeeRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map