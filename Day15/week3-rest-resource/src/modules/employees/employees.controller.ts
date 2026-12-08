
import type { Request, Response, NextFunction } from "express";
import { employeeService } from "./employees.service.js";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
  employeeIdSchema,
} from "./employees.schema.js";
import { toEmployeeResponse } from "./employees.mapper.js";
import { sendSuccess } from "../../utils/api-response.js";
import { AppError } from "../../utils/app-error.js";

function getAuthContext(req: Request) {
  if (!req.auth) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }

  return req.auth;
}

export const employeeController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { tenantId } = getAuthContext(req);
      const employees = await employeeService.getAll(tenantId);

      return sendSuccess(res, employees.map(toEmployeeResponse));
    } catch (error) {
      return next(error);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { tenantId } = getAuthContext(req);
      const { id } = employeeIdSchema.parse(req.params);

      const employee = await employeeService.getById(tenantId, id);

      return sendSuccess(res, toEmployeeResponse(employee));
    } catch (error) {
      return next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const auth = getAuthContext(req);
      const data = createEmployeeSchema.parse(req.body);

      const employee = await employeeService.create(
        { ...data, tenantId: auth.tenantId },
        auth.uid
      );

      return sendSuccess(res, toEmployeeResponse(employee), 201);
    } catch (error) {
      return next(error);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const auth = getAuthContext(req);
      const { id } = employeeIdSchema.parse(req.params);
      const data = updateEmployeeSchema.parse(req.body);

      const employee = await employeeService.update(
        auth.tenantId,
        id,
        data,
        auth.uid
      );

      return sendSuccess(res, toEmployeeResponse(employee));
    } catch (error) {
      return next(error);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const auth = getAuthContext(req);
      const { id } = employeeIdSchema.parse(req.params);

      const employee = await employeeService.delete(
        auth.tenantId,
        id,
        auth.uid
      );

      return sendSuccess(res, toEmployeeResponse(employee));
    } catch (error) {
      return next(error);
    }
  },
};
