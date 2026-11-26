import { z } from "zod";
import { FILTER_TYPES } from "@/domain/filters/filter.types";

export const filterTypeSchema = z.enum(FILTER_TYPES);

export const filterRequestSchema = z.object({
  filter: filterTypeSchema,
});

export type FilterRequest = z.infer<typeof filterRequestSchema>;
