export function toEmployeeResponse(employee) {
    return {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        department: employee.department,
        createdAt: employee.createdAt,
        updatedAt: employee.updatedAt,
    };
}
//# sourceMappingURL=employees.mapper.js.map