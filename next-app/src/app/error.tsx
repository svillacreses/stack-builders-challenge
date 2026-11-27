"use client";

import Button from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div
      className="text-center py-12 px-4 bg-[var(--surface)] border border-[var(--line)] rounded"
      role="alert"
    >
      <p className="m-0 mb-1 font-semibold">Something went wrong</p>
      <p className="m-0 mb-4 text-[var(--text-2)]">Please try again later.</p>
      <Button size="sm" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
