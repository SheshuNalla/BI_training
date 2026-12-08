import { db } from "../db/client.js";
import { auditLogs } from "../db/schema/index.js";
export async function writeAudit(input) {
    await db.insert(auditLogs).values({
        ...input,
        metadata: input.metadata ?? {},
    });
}
//# sourceMappingURL=write-audit.js.map