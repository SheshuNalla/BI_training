
import express from "express";
import cors from "cors";
import { swaggerUi, swaggerDocument } from "./config/swagger.js";
import employeeRoutes from "./modules/employees/employees.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/api-docs.json", (_req, res) => {
  res.json(swaggerDocument);
});
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);
app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "Employee API is running",
  });
});

app.use("/api/employees", employeeRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    data: null,
  });
});

app.use(errorHandler);

export default app;
