import { load } from "cheerio";
import { HackerNewsEntry, hackerNewsEntrySchema } from "./crawler.schema";

export function parseHackerNewsEntries(html: string) {
  const $ = load(html);
  const entries: HackerNewsEntry[] = [];

  $("tr.athing").each((_, element) => {
    const row = $(element);
    const metadataRow = row.next("tr");

    const id = row.attr("id");
    const title = row.find(".titleline > a").first().text().trim();
    const rankText = row.find(".rank").text();
    const pointsText = metadataRow.find(".score").text();
    const commentsText = metadataRow
      .find(".subtext a")
      .filter((_, link) => /comments?/i.test($(link).text()))
      .first()
      .text();

    const rank = Number.parseInt(rankText, 10);
    const points = Number.parseInt(pointsText, 10) || 0;
    const comments = Number.parseInt(commentsText, 10) || 0;

    const result = hackerNewsEntrySchema.safeParse({
      id,
      number: rank,
      title,
      points,
      comments,
    });

    if (result.success) {
      entries.push(result.data);
    }
  });

  return entries;
}
