import { ZodError } from "zod";
import { AppError } from "../utils/app-error.js";
export const errorHandler = (error, _req, res, next) => {
    void next;
    if (error instanceof ZodError) {
        return res.status(400).json({
            success: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Request validation failed",
                details: error.issues,
            },
        });
    }
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            error: {
                code: error.code,
                message: error.message,
            },
        });
    }
    if (typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505") {
        return res.status(409).json({
            success: false,
            error: {
                code: "DUPLICATE_RECORD",
                message: "A record with these details already exists",
            },
        });
    }
    console.error("Unhandled error:", error);
    return res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Something went wrong",
        },
    });
};
//# sourceMappingURL=error-handler.js.map