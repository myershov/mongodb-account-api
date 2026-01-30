import { ObjectId } from 'mongodb';
import { createOrUpdateAccountPayloadSchema } from './model';

export function validateAccountId(
  id: string
): { success: true; data: ObjectId } | { success: false; error: string } {
  if (!ObjectId.isValid(id)) {
    return { success: false, error: 'Invalid account ID' };
  }

  return { success: true, data: new ObjectId(id) };
}

export function validateCreateOrUpdateAccount(body: unknown) {
  return createOrUpdateAccountPayloadSchema.safeParse(body);
}

const patchAccountPayloadSchema = createOrUpdateAccountPayloadSchema
  .partial()
  .refine((data) => data.name !== undefined || data.scope !== undefined, {
    message: 'At least one field (name or scope) must be provided',
  });

export function validatePatchAccount(body: unknown) {
  return patchAccountPayloadSchema.safeParse(body);
}
