import {
  createUsageLog as saveUsageLog,
  getUsageLogs,
  countUsageLogs,
} from "@/infrastructure/database/usage.repository";

interface GetUsageHistoryInput {
  page: number;
  limit: number;
}

export async function getUsageHistory({ page, limit }: GetUsageHistoryInput) {
  const [logs, total] = await Promise.all([
    getUsageLogs({
      skip: (page - 1) * limit,
      take: limit,
    }),
    countUsageLogs(),
  ]);

  return {
    data: logs,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export const createUsageLog = saveUsageLog;
