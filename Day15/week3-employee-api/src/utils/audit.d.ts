export type AuditAction = "CREATE" | "UPDATE" | "DELETE";
export interface AuditEntry {
    action: AuditAction;
    resource: string;
    resourceId: string;
    timestamp: string;
}
export declare function writeAudit(entry: AuditEntry): void;
//# sourceMappingURL=audit.d.ts.map