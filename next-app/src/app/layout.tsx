import "./globals.css";
import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import Button from "@/components/ui/Button";

const font = Source_Sans_3({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "HN Crawler",
  description: "Scrape the first 30 Hacker News entries.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <header className="border-b border-[var(--line)] bg-[var(--surface)]">
          <div className="max-w-content mx-auto flex items-center gap-3.5 py-4 px-5">
            <span
              className="grid place-items-center w-9 h-9 rounded bg-[var(--accent)] text-white font-bold"
              aria-hidden="true"
            >
              HNC
            </span>
            <div>
              <h1 className="text-lg font-semibold leading-tight m-0">
                HN Crawler
              </h1>
              <p className="text-sm text-[var(--text-2)] m-0">
                Scraped entries from{" "}
                <a
                  href="https://news.ycombinator.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Hacker News
                </a>
              </p>
            </div>
            <Button href="/" className="ml-auto">
              Scraped Data
            </Button>
            <Button href="/stats">Usage Stats</Button>
          </div>
        </header>
        <main className="max-w-content mx-auto p-5 pt-4">{children}</main>
      </body>
    </html>
  );
}
