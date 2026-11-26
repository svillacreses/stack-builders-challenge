import { describe, expect, it } from "vitest";
import { countWords } from "./filters.utils";

describe("countWords", () => {
  it("counts whitespace-separated words", () => {
    expect(countWords("Hello world")).toBe(2);
  });

  it("ignores standalone symbols", () => {
    expect(countWords("This is - a test")).toBe(4);
  });

  it("keeps hyphenated words together", () => {
    expect(countWords("Self-explained example")).toBe(2);
  });

  it("ignores punctuation", () => {
    expect(countWords("Hello, world!")).toBe(2);
  });

  it("handles empty strings", () => {
    expect(countWords("")).toBe(0);
  });

  it("handles multiple spaces", () => {
    expect(countWords("Hello    world")).toBe(2);
  });
});
