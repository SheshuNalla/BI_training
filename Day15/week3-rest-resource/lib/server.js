import "dotenv/config";
import app from "./app.js";
import { pool } from "./db/client.js";
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
process.on("SIGTERM", async () => {
    server.close();
    await pool.end();
    process.exit(0);
});
//# sourceMappingURL=server.js.map