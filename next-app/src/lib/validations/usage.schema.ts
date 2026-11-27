import { z } from "zod";

export const usageQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type UsageQuery = z.infer<typeof usageQuerySchema>;

export const usageLogSchema = z.object({
  id: z.string(),
  requestedAt: z.date(),
  filtered: z.boolean(),
  filterWordCount: z.number().int().min(0).max(99).nullable(),
  filterComparison: z.string().nullable(),
  filterOrderBy: z.string().nullable(),
  filterOrderField: z.string().nullable(),
  entriesProcessed: z.number().int().min(0),
  resultCount: z.number().int().min(0),
  executionTimeMs: z.number().int().min(0),
  success: z.boolean(),
  errorMessage: z.string().nullable(),
});

export type UsageLog = z.infer<typeof usageLogSchema>;
