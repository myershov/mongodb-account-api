import { z } from 'zod';

export const documentModelSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date().nullable(),
});

export type DocumentModel = z.infer<typeof documentModelSchema>;
