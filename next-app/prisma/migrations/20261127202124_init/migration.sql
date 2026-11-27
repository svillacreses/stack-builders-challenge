-- CreateTable
CREATE TABLE "UsageLog" (
    "id" TEXT NOT NULL,
    "requestedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "filtered" BOOLEAN NOT NULL DEFAULT false,
    "filterWordCount" INTEGER,
    "filterComparison" TEXT,
    "filterOrderBy" TEXT,
    "filterOrderField" TEXT,
    "entriesProcessed" INTEGER NOT NULL,
    "resultCount" INTEGER NOT NULL,
    "executionTimeMs" INTEGER NOT NULL,
    "success" BOOLEAN NOT NULL DEFAULT true,
    "errorMessage" TEXT,

    CONSTRAINT "UsageLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UsageLog_requestedAt_idx" ON "UsageLog"("requestedAt");

-- CreateIndex
CREATE INDEX "UsageLog_filterWordCount_idx" ON "UsageLog"("filterWordCount");
