import type { FilterParams } from "@/domain/filters/filter.types";
import { crawlHackerNews } from "@/modules/crawler/crawler.service";
import { createUsageLog } from "@/modules/usage/usage.service";
import { countWords } from "./filters.utils";

export async function executeFilter(filter: FilterParams) {
  const startTime = performance.now();
  const { filtered = "0", word_amount, comparison, order_by, order } = filter;

  let entriesProcessed = 0;

  try {
    const entries = await crawlHackerNews();

    entriesProcessed = entries.length;
    let filteredEntries = [...entries];

    if (word_amount && !Number.isNaN(word_amount)) {
      filteredEntries = filteredEntries.filter((entry) => {
        const wordCount = countWords(entry.title);
        if (comparison !== "more" && comparison !== "less_equal") {
          throw new Error(`Invalid comparison value: "${comparison}".`);
        }
        return comparison === "more"
          ? wordCount > parseInt(word_amount)
          : wordCount <= parseInt(word_amount);
      });
    } else if (filtered === "1" && word_amount) {
      throw new Error(`Invalid word amount value: "${word_amount}".`);
    }

    if (
      (order_by === "comments" || order_by === "points") &&
      (order === "asc" || order === "desc")
    ) {
      filteredEntries.sort((a, b) =>
        order_by === "comments"
          ? order === "asc"
            ? a.comments - b.comments
            : b.comments - a.comments
          : order === "asc"
            ? a.points - b.points
            : b.points - a.points
      );
    } else if (filtered === "1" && order_by && order) {
      throw new Error(
        `Invalid order values: order by "${order_by}" (${order})`
      );
    }

    const executionTimeMs = Math.round(performance.now() - startTime);

    await createUsageLog({
      filtered: filtered === "1",
      filterWordCount: parseInt(word_amount || "0"),
      filterComparison: comparison,
      filterOrderBy: order,
      filterOrderField: order_by,
      entriesProcessed,
      resultCount: filteredEntries.length,
      executionTimeMs,
      success: true,
    });

    return filteredEntries;
  } catch (error) {
    await createUsageLog({
      filtered: filtered === "1",
      filterWordCount: parseInt(word_amount || "0"),
      filterComparison: comparison,
      filterOrderBy: order,
      filterOrderField: order_by,
      entriesProcessed,
      resultCount: 0,
      executionTimeMs: Math.round(performance.now() - startTime),
      success: false,
      errorMessage: error instanceof Error ? error.message : "Unknown error",
    });

    throw error;
  }
}
