import type { FilterType } from "@/domain/filters/filter.types";
import { crawlHackerNews } from "@/modules/crawler/crawler.service";
import { createUsageLog } from "@/modules/usage/usage.service";
import { countWords } from "./filters.utils";

export async function executeFilter(filter: FilterType) {
  const startTime = performance.now();

  let entriesProcessed = 0;

  try {
    const entries = await crawlHackerNews();

    entriesProcessed = entries.length;

    const filteredEntries = entries.filter((entry) => {
      const wordCount = countWords(entry.title);

      return filter === "COMMENTS" ? wordCount > 5 : wordCount <= 5;
    });

    filteredEntries.sort((a, b) =>
      filter === "COMMENTS" ? b.comments - a.comments : b.points - a.points
    );

    const executionTimeMs = Math.round(performance.now() - startTime);

    await createUsageLog({
      filterType: filter,
      entriesProcessed,
      resultCount: filteredEntries.length,
      executionTimeMs,
      success: true,
    });

    return filteredEntries;
  } catch (error) {
    await createUsageLog({
      filterType: filter,
      entriesProcessed,
      resultCount: 0,
      executionTimeMs: Math.round(performance.now() - startTime),
      success: false,
      errorMessage: error instanceof Error ? error.message : "Unknown error",
    });

    throw error;
  }
}
