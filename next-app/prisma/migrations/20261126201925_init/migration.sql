-- CreateEnum
CREATE TYPE "FilterType" AS ENUM ('COMMENTS', 'POINTS');

-- CreateTable
CREATE TABLE "UsageLog" (
    "id" TEXT NOT NULL,
    "requestedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "filterType" "FilterType" NOT NULL,
    "entriesProcessed" INTEGER NOT NULL,
    "resultCount" INTEGER NOT NULL,
    "executionTimeMs" INTEGER,
    "success" BOOLEAN NOT NULL DEFAULT true,
    "errorMessage" TEXT,

    CONSTRAINT "UsageLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UsageLog_requestedAt_idx" ON "UsageLog"("requestedAt");

-- CreateIndex
CREATE INDEX "UsageLog_filterType_idx" ON "UsageLog"("filterType");
