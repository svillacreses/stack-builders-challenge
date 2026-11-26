import { z } from "zod";
import { FILTER_TYPES } from "@/domain/filters/filter.types";

export const usageQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  filterType: z.enum(FILTER_TYPES).optional(),
});

export type UsageQuery = z.infer<typeof usageQuerySchema>;
