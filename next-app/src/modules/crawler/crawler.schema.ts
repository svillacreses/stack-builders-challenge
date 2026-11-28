import { z } from "zod";

export const hackerNewsEntrySchema = z.object({
  id: z.string(),
  rank: z.number().int(),
  title: z.string().min(1),
  points: z.number().int(),
  comments: z.number().int(),
});

export const hackerNewsEntriesSchema = z.array(hackerNewsEntrySchema);

export type HackerNewsEntry = z.infer<typeof hackerNewsEntrySchema>;
