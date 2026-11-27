import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createUsageLog as saveUsageLog,
  getUsageLogs,
  countUsageLogs,
} from "@/infrastructure/database/usage.repository";
import { createUsageLog, getUsageHistory } from "./usage.service";

vi.mock("@/infrastructure/database/usage.repository", () => ({
  createUsageLog: vi.fn(),
  getUsageLogs: vi.fn(),
  countUsageLogs: vi.fn(),
}));

describe("usage.service", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(saveUsageLog).mockResolvedValue({} as never);
    vi.mocked(getUsageLogs).mockResolvedValue([] as never);
    vi.mocked(countUsageLogs).mockResolvedValue(0);
  });

  it("forwards usage log data to the repository", async () => {
    const data = {
      filtered: true,
      filterWordCount: 5,
      filterComparison: "more",
      filterOrderBy: "desc",
      filterOrderField: "comments",
      entriesProcessed: 30,
      resultCount: 12,
      executionTimeMs: 150,
      success: true,
    };

    await createUsageLog(data);

    expect(saveUsageLog).toHaveBeenCalledWith(data);
  });

  it("returns usage history with pagination information", async () => {
    const logs = [
      {
        id: "1",
        filtered: true,
        filterWordCount: 5,
        filterComparison: "more",
        filterOrderBy: "desc",
        filterOrderField: "comments",
      },
      {
        id: "2",
        filtered: false,
        filterWordCount: 10,
        filterComparison: "less_equal",
        filterOrderBy: "asc",
        filterOrderField: "points",
      },
    ];

    vi.mocked(getUsageLogs).mockResolvedValue(logs as never);
    vi.mocked(countUsageLogs).mockResolvedValue(25);

    const result = await getUsageHistory({
      page: 2,
      limit: 10,
    });

    expect(result).toEqual({
      data: logs,
      pagination: {
        page: 2,
        limit: 10,
        total: 25,
        totalPages: 3,
      },
    });

    expect(getUsageLogs).toHaveBeenCalledWith({
      where: {},
      skip: 10,
      take: 10,
    });
  });
});
