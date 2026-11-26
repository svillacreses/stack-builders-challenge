import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseHackerNewsEntries } from "./crawler.parser";

const html = readFileSync(
  new URL("../../../tests/fixtures/hacker-news.html", import.meta.url),
  "utf-8"
);

describe("parseHackerNewsEntries", () => {
  const entries = parseHackerNewsEntries(html);

  it("should extract all 30 Hacker News entries", () => {
    expect(entries).toHaveLength(30);
  });

  it("should correctly extract the first entry", () => {
    expect(entries[0]).toEqual({
      id: "50657265",
      number: 1,
      title: "AMD Specific Patches for Llama.cpp",
      points: 183,
      comments: 48,
    });
  });

  it("should correctly pair stories with their metadata", () => {
    expect(entries[2]).toMatchObject({
      id: "50657530",
      number: 3,
      points: 111,
      comments: 166,
    });

    expect(entries[6]).toMatchObject({
      id: "50653667",
      number: 7,
      points: 401,
      comments: 226,
    });
  });

  it("should correctly extract self-posts", () => {
    expect(entries[17]).toMatchObject({
      id: "50655664",
      number: 18,
      title: "Tell HN: Happy Thanksgiving",
      points: 506,
      comments: 128,
    });
  });

  it("should preserve the original ranking", () => {
    expect(entries.map((entry) => entry.number)).toEqual(
      Array.from({ length: 30 }, (_, index) => index + 1)
    );
  });

  it("should return an empty array for empty HTML", () => {
    expect(parseHackerNewsEntries("")).toEqual([]);
  });

  it("should return an empty array for HTML without stories", () => {
    expect(
      parseHackerNewsEntries("<html><body><h1>Hello</h1></body></html>")
    ).toEqual([]);
  });

  it("should default missing points and comments to zero", () => {
    const incompleteHtml = `
      <table>
        <tr class="athing submission" id="12345">
          <td><span class="rank">1.</span></td>
          <td class="title">
            <span class="titleline">
              <a href="https://example.com">Example Story</a>
            </span>
          </td>
        </tr>
        <tr>
          <td colspan="2"></td>
          <td class="subtext"></td>
        </tr>
      </table>
    `;

    expect(parseHackerNewsEntries(incompleteHtml)).toEqual([
      {
        id: "12345",
        number: 1,
        title: "Example Story",
        points: 0,
        comments: 0,
      },
    ]);
  });
});
