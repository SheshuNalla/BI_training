import type { Request, Response, NextFunction } from "express";
export declare const employeeController: {
    getAll(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    getById(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    create(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    update(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
    delete(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
};
