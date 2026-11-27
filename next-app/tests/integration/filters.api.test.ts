import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/filters/route";
import { executeFilter } from "@/modules/filters/filters.service";

vi.mock("@/modules/filters/filters.service", () => ({
  executeFilter: vi.fn(),
}));

describe("POST /api/filters", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns filtered entries for a valid request", async () => {
    const mockEntries = [
      {
        id: "123",
        rank: 1,
        title: "A story with more than five words",
        points: 100,
        comments: 50,
      },
    ];

    vi.mocked(executeFilter).mockResolvedValue(mockEntries);

    const request = new Request("http://localhost/api/filters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filter: {
          filtered: "1",
          word_amount: "5",
          comparison: "more",
          order_by: "comments",
          order: "desc",
        },
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(mockEntries);
    expect(executeFilter).toHaveBeenCalledWith({
      filtered: "1",
      word_amount: "5",
      comparison: "more",
      order_by: "comments",
      order: "desc",
    });
  });

  it("returns 400 for an invalid filter", async () => {
    const request = new Request("http://localhost/api/filters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filter: "INVALID" }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(executeFilter).not.toHaveBeenCalled();
  });

  it("returns 500 when the service fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(executeFilter).mockRejectedValue(new Error("Crawler failed"));

    const request = new Request("http://localhost/api/filters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filter: {
          filtered: "1",
          word_amount: "5",
          comparison: "more",
          order_by: "comments",
          order: "desc",
        },
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "Failed to process filter request",
    });
  });
});
