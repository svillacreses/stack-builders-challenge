import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/usage/route";
import { getUsageHistory } from "@/modules/usage/usage.service";

vi.mock("@/modules/usage/usage.service", () => ({
  getUsageHistory: vi.fn(),
}));

describe("GET /api/usage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns usage history with default pagination", async () => {
    const mockResult = {
      data: [
        {
          id: "123",
          filtered: true,
          filterWordCount: 5,
          filterComparison: "more",
          filterOrderBy: "desc",
          filterOrderField: "comments",
          entriesProcessed: 30,
          resultCount: 12,
        },
      ],
      pagination: {
        page: 1,
        limit: 20,
        total: 1,
        totalPages: 1,
      },
    };

    vi.mocked(getUsageHistory).mockResolvedValue(mockResult as never);

    const request = new Request("http://localhost/api/usage");

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(mockResult);

    expect(getUsageHistory).toHaveBeenCalledWith({
      page: 1,
      limit: 20,
    });
  });

  it("applies pagination parameters", async () => {
    vi.mocked(getUsageHistory).mockResolvedValue({
      data: [],
      pagination: {
        page: 2,
        limit: 10,
        total: 25,
        totalPages: 3,
      },
    });

    const request = new Request("http://localhost/api/usage?page=2&limit=10");

    const response = await GET(request);

    expect(response.status).toBe(200);

    expect(getUsageHistory).toHaveBeenCalledWith({
      page: 2,
      limit: 10,
    });
  });

  it("returns 400 for invalid query parameters", async () => {
    const request = new Request("http://localhost/api/usage?page=0&limit=500");

    const response = await GET(request);

    expect(response.status).toBe(400);
    expect(getUsageHistory).not.toHaveBeenCalled();
  });

  it("returns 500 when the service fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    vi.mocked(getUsageHistory).mockRejectedValue(new Error("Database error"));

    const request = new Request("http://localhost/api/usage");

    const response = await GET(request);

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "Failed to retrieve usage history",
    });
  });
});
