export default function EmptyTable({
  title = "No entries found",
  message = "Please try again later",
  extra,
}: {
  title?: string;
  message?: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="text-center py-12 px-4 bg-[var(--surface)] border border-[var(--line)] rounded">
      <p className="m-0 mb-1 font-semibold">{title}</p>
      <p className="m-0 mb-4 text-[var(--text-2)]">{message}</p>
      {extra}
    </div>
  );
}
