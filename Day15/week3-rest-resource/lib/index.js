import { onRequest } from "firebase-functions/v2/https";
import app from "./app.js";
export const api = onRequest({
    region: "us-central1",
}, app);
//# sourceMappingURL=index.js.map