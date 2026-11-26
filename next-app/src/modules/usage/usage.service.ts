import type { FilterType } from "@/domain/filters/filter.types";
import {
  createUsageLog as saveUsageLog,
  getUsageLogs,
  countUsageLogs,
} from "@/infrastructure/database/usage.repository";

interface GetUsageHistoryInput {
  page: number;
  limit: number;
  filterType?: FilterType;
}

export async function getUsageHistory({
  page,
  limit,
  filterType,
}: GetUsageHistoryInput) {
  const [logs, total] = await Promise.all([
    getUsageLogs({
      where: filterType ? { filterType } : {},
      skip: (page - 1) * limit,
      take: limit,
    }),
    countUsageLogs(filterType),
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
