import { beforeEach, describe, expect, it, vi } from "vitest";
import { executeFilter } from "./filters.service";
import { crawlHackerNews } from "@/modules/crawler/crawler.service";
import { createUsageLog } from "@/modules/usage/usage.service";

vi.mock("@/modules/crawler/crawler.service", () => ({
  crawlHackerNews: vi.fn(),
}));

vi.mock("@/modules/usage/usage.service", () => ({
  createUsageLog: vi.fn(),
}));

const mockEntries = [
  {
    id: "1",
    rank: 1,
    title: "This title contains exactly six different words",
    points: 100,
    comments: 20,
  },
  {
    id: "2",
    rank: 2,
    title: "Short title with five words",
    points: 300,
    comments: 10,
  },
  {
    id: "3",
    rank: 3,
    title: "Another title with more than five total words",
    points: 200,
    comments: 50,
  },
  {
    id: "4",
    rank: 4,
    title: "Only four words here",
    points: 400,
    comments: 5,
  },
];

describe("executeFilter", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(crawlHackerNews).mockResolvedValue(mockEntries);
    vi.mocked(createUsageLog).mockResolvedValue({} as never);
  });

  it("filters titles with more than 5 words and sorts by comments", async () => {
    const result = await executeFilter({
      filtered: "1",
      word_amount: "5",
      comparison: "more",
      order_by: "comments",
      order: "desc",
    });

    expect(result.map((entry) => entry.id)).toEqual(["3", "1"]);
  });

  it("filters titles with 5 or fewer words and sorts by points", async () => {
    const result = await executeFilter({
      filtered: "1",
      word_amount: "5",
      comparison: "less_equal",
      order_by: "points",
      order: "desc",
    });

    expect(result.map((entry) => entry.id)).toEqual(["4", "2"]);
  });

  it("creates a usage log after successful execution", async () => {
    await executeFilter({
      filtered: "1",
      word_amount: "5",
      comparison: "more",
      order_by: "comments",
      order: "desc",
    });

    expect(createUsageLog).toHaveBeenCalledWith(
      expect.objectContaining({
        filtered: true,
        filterWordCount: 5,
        filterComparison: "more",
        filterOrderBy: "desc",
        filterOrderField: "comments",
        entriesProcessed: 4,
        resultCount: 2,
        success: true,
      })
    );
  });

  it("logs an error when crawling fails", async () => {
    vi.mocked(crawlHackerNews).mockRejectedValue(new Error("Network error"));

    await expect(
      executeFilter({
        filtered: "1",
        word_amount: "5",
        comparison: "more",
        order_by: "comments",
        order: "desc",
      })
    ).rejects.toThrow("Network error");

    expect(createUsageLog).toHaveBeenCalledWith(
      expect.objectContaining({
        filtered: true,
        filterWordCount: 5,
        filterComparison: "more",
        filterOrderBy: "desc",
        filterOrderField: "comments",
        entriesProcessed: 0,
        resultCount: 0,
        success: false,
        errorMessage: "Network error",
      })
    );
  });

  it("sorts by comments correctly when all entries have equal comments", async () => {
    const equalCommentsEntries = mockEntries.map((e) => ({
      ...e,
      comments: 50,
    }));
    vi.mocked(crawlHackerNews).mockResolvedValue(equalCommentsEntries);

    const result = await executeFilter({
      filtered: "1",
      word_amount: "5",
      comparison: "more",
      order_by: "comments",
      order: "desc",
    });

    expect(result.map((e) => e.id)).toEqual(["1", "3"]);
  });

  it("sorts by points correctly when all entries have equal points", async () => {
    const equalPointsEntries = mockEntries.map((e) => ({
      ...e,
      points: 250,
    }));
    vi.mocked(crawlHackerNews).mockResolvedValue(equalPointsEntries);

    const result = await executeFilter({
      filtered: "1",
      word_amount: "5",
      comparison: "more",
      order_by: "points",
      order: "asc",
    });

    expect(result.map((e) => e.id)).toEqual(["1", "3"]);
  });
});
