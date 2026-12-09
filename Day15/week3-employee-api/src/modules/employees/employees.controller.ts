
import type { Request, Response, NextFunction } from "express";

import { employeeService } from "./employees.service.js";
import {
  createEmployeeSchema,
  updateEmployeeSchema,
  employeeIdSchema,
} from "./employees.schema.js";

import { mapEmployee, mapEmployees } from "./employees.mapper.js";
import { sendSuccess } from "../../utils/response.js";
import { AppError } from "../../utils/app-error.js";

export const employeeController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const employees = await employeeService.getAllEmployees();

      return sendSuccess(
        res,
        mapEmployees(employees),
        "Employees retrieved"
      );
    } catch (error) {
      next(error);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = employeeIdSchema.safeParse(req.params.id);

      if (!id.success) {
        throw new AppError("Invalid employee ID", 400);
      }

      const employee = await employeeService.getEmployeeById(id.data);

      return sendSuccess(
        res,
        mapEmployee(employee),
        "Employee retrieved"
      );
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = createEmployeeSchema.safeParse(req.body);

      if (!parsed.success) {
        throw new AppError("Invalid employee data", 400);
      }

      const employee = await employeeService.createEmployee(parsed.data);

      return sendSuccess(
        res,
        mapEmployee(employee),
        "Employee created",
        201
      );
    } catch (error) {
      next(error);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = employeeIdSchema.safeParse(req.params.id);

      if (!id.success) {
        throw new AppError("Invalid employee ID", 400);
      }

      const parsed = updateEmployeeSchema.safeParse(req.body);

      if (!parsed.success) {
        throw new AppError("Invalid employee data", 400);
      }

      const employee = await employeeService.updateEmployee(
        id.data,
        parsed.data
      );

      return sendSuccess(
        res,
        mapEmployee(employee),
        "Employee updated"
      );
    } catch (error) {
      next(error);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = employeeIdSchema.safeParse(req.params.id);

      if (!id.success) {
        throw new AppError("Invalid employee ID", 400);
      }

      await employeeService.deleteEmployee(id.data);

      return sendSuccess(
        res,
        null,
        "Employee deleted"
      );
    } catch (error) {
      next(error);
    }
  },
};
