import { NextFunction, Request, Response } from 'express';
import { createOrUpdateAccountPayloadSchema } from './model';

const createAccountPayloadSchema = createOrUpdateAccountPayloadSchema.strict();
const replaceAccountPayloadSchema = createOrUpdateAccountPayloadSchema.strict();
const patchAccountPayloadSchema = createOrUpdateAccountPayloadSchema
  .partial()
  .strict()
  .refine((data) => data.name !== undefined || data.scope !== undefined, {
    message: 'At least one field (name or scope) must be provided',
  });

export function validateCreateAccountBody(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const result = createAccountPayloadSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json(result.error.issues);
    return;
  }

  req.body = result.data;
  next();
}

export function validateReplaceAccountBody(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const result = replaceAccountPayloadSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json(result.error.issues);
    return;
  }

  req.body = result.data;
  next();
}

export function validatePatchAccountBody(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const result = patchAccountPayloadSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json(result.error.issues);
    return;
  }

  req.body = result.data;
  next();
}
