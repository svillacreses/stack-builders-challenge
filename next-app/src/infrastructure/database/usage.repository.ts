import prisma from "./prisma";
import type { FilterType } from "@/domain/filters/filter.types";

interface CreateUsageLogInput {
  filterType: FilterType;
  entriesProcessed: number;
  resultCount: number;
  executionTimeMs?: number;
  success?: boolean;
  errorMessage?: string;
}

export async function createUsageLog(data: CreateUsageLogInput) {
  return prisma.usageLog.create({ data });
}

export async function getUsageLogs() {
  return prisma.usageLog.findMany({
    orderBy: { requestedAt: "desc" },
  });
}
