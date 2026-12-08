import type { Response } from "express";
export declare function sendSuccess<T>(res: Response, data: T, status?: number): Response<any, Record<string, any>>;
