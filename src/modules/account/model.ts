import { z } from 'zod';
import { documentModelSchema } from '@modules/document/model';
import { ObjectId } from 'mongodb';

export const accountScopeEnum = z.enum(['account', 'prospect', 'child']);

export type AccountScope = z.infer<typeof accountScopeEnum>;

export const accountSchema = documentModelSchema.extend({
  _id: z.instanceof(ObjectId).optional(),
  name: z.string(),
  scope: accountScopeEnum,
});

export type Account = z.infer<typeof accountSchema>;

export const createOrUpdateAccountPayloadSchema = z.object({
  name: z.string(),
  scope: accountScopeEnum,
});

export type CreateOrUpdateAccountPayload = z.infer<
  typeof createOrUpdateAccountPayloadSchema
>;
