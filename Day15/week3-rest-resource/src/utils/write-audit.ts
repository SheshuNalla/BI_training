
import { db } from "../db/client.js";
import { auditLogs } from "../db/schema/index.js";

interface AuditInput {
  tenantId: string;
  actorId: string;
  action: string;
  resource: string;
  resourceId: string;
  metadata?: Record<string, unknown>;
}

export async function writeAudit(input: AuditInput) {
  await db.insert(auditLogs).values({
    ...input,
    metadata: input.metadata ?? {},
  });
}
