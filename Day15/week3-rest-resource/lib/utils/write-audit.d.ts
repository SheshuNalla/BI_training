interface AuditInput {
    tenantId: string;
    actorId: string;
    action: string;
    resource: string;
    resourceId: string;
    metadata?: Record<string, unknown>;
}
export declare function writeAudit(input: AuditInput): Promise<void>;
export {};
