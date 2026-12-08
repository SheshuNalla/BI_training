import "dotenv/config";
import { initializeApp, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { z } from "zod";
import { AppError } from "../utils/app-error.js";
if (getApps().length === 0) {
    initializeApp();
}
export const verifyFirebaseToken = async (req, _res, next) => {
    const authorization = req.header("authorization");
    if (!authorization?.startsWith("Bearer ")) {
        return next(new AppError("Authentication required", 401, "UNAUTHORIZED"));
    }
    try {
        const token = authorization.slice(7);
        const decoded = await getAuth().verifyIdToken(token);
        const tenant = z.string().uuid().safeParse(decoded.tenantId);
        if (!tenant.success) {
            throw new AppError("Valid tenant context is required", 403, "TENANT_CONTEXT_MISSING");
        }
        req.auth = {
            uid: decoded.uid,
            tenantId: tenant.data,
        };
        return next();
    }
    catch (error) {
        if (error instanceof AppError) {
            return next(error);
        }
        return next(new AppError("Invalid or expired token", 401, "INVALID_TOKEN"));
    }
};
//# sourceMappingURL=verify-firebase-token.js.map