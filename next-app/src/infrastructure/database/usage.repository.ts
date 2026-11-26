import prisma from "./prisma";
import type { FilterType } from "@/domain/filters/filter.types";

interface GetUsageLogsInput {
  where?: {
    filterType?: FilterType;
  };
  skip: number;
  take: number;
}

export async function createUsageLog(data: {
  filterType: FilterType;
  entriesProcessed: number;
  resultCount: number;
  executionTimeMs?: number;
  success?: boolean;
  errorMessage?: string;
}) {
  return prisma.usageLog.create({ data });
}

export async function getUsageLogs({ where, skip, take }: GetUsageLogsInput) {
  return prisma.usageLog.findMany({
    where,
    skip,
    take,
    orderBy: { requestedAt: "desc" },
  });
}

export async function countUsageLogs(filterType?: FilterType) {
  return prisma.usageLog.count({
    where: filterType ? { filterType } : {},
  });
}
