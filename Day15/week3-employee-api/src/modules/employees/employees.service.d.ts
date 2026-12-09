export declare const employeeService: {
    getAllEmployees(): Promise<{
        id: string;
        name: string;
        email: string;
        department: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getEmployeeById(id: string): Promise<{
        id: string;
        name: string;
        email: string;
        department: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    createEmployee(data: {
        name: string;
        email: string;
        department: string;
    }): Promise<{
        createdAt: Date;
        department: string;
        email: string;
        id: string;
        name: string;
        updatedAt: Date;
    }>;
    updateEmployee(id: string, data: {
        name?: string | undefined;
        email?: string | undefined;
        department?: string | undefined;
    }): Promise<{
        id: string;
        name: string;
        email: string;
        department: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    deleteEmployee(id: string): Promise<{
        createdAt: Date;
        department: string;
        email: string;
        id: string;
        name: string;
        updatedAt: Date;
    }>;
};
//# sourceMappingURL=employees.service.d.ts.map