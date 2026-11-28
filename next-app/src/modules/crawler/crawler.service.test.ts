import { beforeEach, describe, expect, it, vi } from "vitest";
import { crawlHackerNews } from "./crawler.service";
import { fetchHackerNewsHtml } from "@/infrastructure/http/hacker-news.client";
import { parseHackerNewsEntries } from "./crawler.parser";

vi.mock("@/infrastructure/http/hacker-news.client", () => ({
  fetchHackerNewsHtml: vi.fn(),
}));

vi.mock("./crawler.parser", () => ({
  parseHackerNewsEntries: vi.fn(),
}));

const mockEntries = Array.from({ length: 35 }, (_, index) => ({
  id: String(index + 1),
  rank: index + 1,
  title: `Story ${index + 1}`,
  points: 100,
  comments: 20,
}));

describe("crawlHackerNews", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(fetchHackerNewsHtml).mockResolvedValue("<html></html>");
    vi.mocked(parseHackerNewsEntries).mockReturnValue(mockEntries);
  });

  it("fetches and parses Hacker News HTML", async () => {
    await crawlHackerNews();

    expect(fetchHackerNewsHtml).toHaveBeenCalledOnce();
    expect(parseHackerNewsEntries).toHaveBeenCalledWith("<html></html>");
  });

  it("returns only the first 30 entries", async () => {
    const result = await crawlHackerNews();

    expect(result).toHaveLength(30);
    expect(result[0].id).toBe("1");
    expect(result[29].id).toBe("30");
  });

  it("returns all entries when fewer than 30 are available", async () => {
    vi.mocked(parseHackerNewsEntries).mockReturnValue(mockEntries.slice(0, 10));

    const result = await crawlHackerNews();

    expect(result).toHaveLength(10);
  });

  it("propagates errors when fetching HTML fails", async () => {
    vi.mocked(fetchHackerNewsHtml).mockRejectedValue(
      new Error("Network error")
    );

    await expect(crawlHackerNews()).rejects.toThrow("Network error");
  });

  it("returns exactly 30 entries when exactly 30 are available", async () => {
    const exactEntries = mockEntries.slice(0, 30);
    vi.mocked(parseHackerNewsEntries).mockReturnValue(exactEntries);

    const result = await crawlHackerNews();

    expect(result).toHaveLength(30);
    expect(result).toEqual(exactEntries);
  });
});
