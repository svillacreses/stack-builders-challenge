const HACKER_NEWS_URL = "https://news.ycombinator.com/";

export async function fetchHackerNewsHtml(): Promise<string> {
  const response = await fetch(HACKER_NEWS_URL, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Hacker News request failed: ${response.status}`);
  }

  return response.text();
}
