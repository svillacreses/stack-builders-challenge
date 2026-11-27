export default function SkeletonTable() {
  return (
    <div aria-busy="true" aria-label="Loading entries">
      {Array.from({ length: 14 }).map((_, i) => (
        <div
          key={i}
          className="h-11 mb-2 rounded bg-[var(--line)] animate-pulse"
        />
      ))}
    </div>
  );
}
