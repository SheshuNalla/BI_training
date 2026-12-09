export function writeAudit(entry) {
    console.log("[AUDIT]", {
        ...entry,
        timestamp: new Date().toISOString(),
    });
}
//# sourceMappingURL=audit.js.map