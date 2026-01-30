import { z } from 'zod';

export const documentModelSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date().optional(),
});

export type DocumentModel = z.infer<typeof documentModelSchema>;
