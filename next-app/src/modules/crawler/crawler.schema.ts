import { z } from "zod";

export const hackerNewsEntrySchema = z.object({
  id: z.string(),
  number: z.number().int().positive(),
  title: z.string().min(1),
  points: z.number().int().nonnegative(),
  comments: z.number().int().nonnegative(),
});

export const hackerNewsEntriesSchema = z.array(hackerNewsEntrySchema);

export type HackerNewsEntry = z.infer<typeof hackerNewsEntrySchema>;
