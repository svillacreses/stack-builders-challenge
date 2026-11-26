export const FILTER_TYPES = {
  COMMENTS: "COMMENTS",
  POINTS: "POINTS",
} as const;

export type FilterType = (typeof FILTER_TYPES)[keyof typeof FILTER_TYPES];
