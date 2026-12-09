import { pool } from "./index.js";
try {
    const result = await pool.query("SELECT NOW()");
    console.log("PostgreSQL connected:", result.rows[0]);
}
catch (error) {
    console.error("Database connection failed:", error);
}
finally {
    await pool.end();
}
//# sourceMappingURL=test-connection.js.map