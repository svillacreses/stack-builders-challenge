import { fetchHackerNewsHtml } from "@/infrastructure/http/hacker-news.client";
import { parseHackerNewsEntries } from "./crawler.parser";

const CRAWLER_LIMIT = 30;

export async function crawlHackerNews() {
  const html = await fetchHackerNewsHtml();

  const entries = parseHackerNewsEntries(html);

  return entries.slice(0, CRAWLER_LIMIT);
}
