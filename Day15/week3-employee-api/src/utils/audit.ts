
export type AuditAction = "CREATE" | "UPDATE" | "DELETE";

export interface AuditEntry {
  action: AuditAction;
  resource: string;
  resourceId: string;
  timestamp: string;
}

export function writeAudit(entry: AuditEntry) {
  console.log("[AUDIT]", {
    ...entry,
    timestamp: new Date().toISOString(),
  });
}
