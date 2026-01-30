import type { NextFunction, Request, Response } from 'express';
import { ObjectId } from 'mongodb';

type ObjectIdValidationResult =
  | { success: true; data: ObjectId }
  | { success: false; error: string };

export function validateObjectId(
  value: string,
  label = 'ID'
): ObjectIdValidationResult {
  if (!value || value.trim() === '') {
    return { success: false, error: `Missing ${label}` };
  }

  if (!ObjectId.isValid(value)) {
    return { success: false, error: `Invalid ${label}` };
  }

  return { success: true, data: new ObjectId(value) };
}

export function validateObjectIdParam(
  paramName: string,
  label = `${paramName} ID`,
) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const value = req.params[paramName];
    const result = validateObjectId(value, label);

    if (!result.success) {
      res.status(400).json({ error: result.error });
      return;
    }

    next();
  };
}
