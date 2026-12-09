export declare const employeeRepository: {
    findAll(): Promise<{
        id: string;
        name: string;
        email: string;
        department: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findById(id: string): Promise<{
        id: string;
        name: string;
        email: string;
        department: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    create(data: {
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
    } | undefined>;
    update(id: string, data: {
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
    } | null>;
    delete(id: string): Promise<{
        createdAt: Date;
        department: string;
        email: string;
        id: string;
        name: string;
        updatedAt: Date;
    } | null>;
};
//# sourceMappingURL=employees.repository.d.ts.map