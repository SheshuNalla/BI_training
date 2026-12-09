export function mapEmployee(employee) {
    return {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        department: employee.department,
        createdAt: employee.createdAt,
        updatedAt: employee.updatedAt,
    };
}
export function mapEmployees(employeeList) {
    return employeeList.map(mapEmployee);
}
//# sourceMappingURL=employees.mapper.js.map