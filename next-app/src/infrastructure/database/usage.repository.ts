import prisma from "./prisma";

interface GetUsageLogsInput {
  skip: number;
  take: number;
}

export async function createUsageLog(data: {
  entriesProcessed: number;
  filtered?: boolean;
  filterWordCount?: number;
  filterComparison?: string;
  filterOrderBy?: string;
  filterOrderField?: string;
  resultCount: number;
  executionTimeMs: number;
  success?: boolean;
  errorMessage?: string;
}) {
  return prisma.usageLog.create({ data });
}

export async function getUsageLogs({ skip, take }: GetUsageLogsInput) {
  return prisma.usageLog.findMany({
    skip,
    take,
    orderBy: { requestedAt: "desc" },
  });
}

export async function countUsageLogs() {
  return prisma.usageLog.count();
}
