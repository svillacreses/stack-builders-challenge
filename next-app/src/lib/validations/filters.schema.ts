import { z } from "zod";

export const filterRequestSchema = z.object({
  filter: z.object({
    filtered: z.enum(["0", "1"]),
    word_amount: z.string().optional(),
    comparison: z.enum(["more", "less_equal"]).optional(),
    order: z.enum(["asc", "desc"]).optional(),
    order_by: z.enum(["comments", "points"]).optional(),
  }),
});

export type FilterRequest = z.infer<typeof filterRequestSchema>;
