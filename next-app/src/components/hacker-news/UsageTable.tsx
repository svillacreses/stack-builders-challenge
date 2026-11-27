import { UsageLog } from "@/lib/validations/usage.schema";
import { UsageParams } from "@/domain/usage.types";
import { getUsageHistory } from "@/modules/usage/usage.service";
import EmptyTable from "@/components/ui/EmptyTable";
import Button from "@/components/ui/Button";

interface UsageProps {
  params: UsageParams;
}

export async function UsageTable({ params }: UsageProps) {
  const { page = "1", limit = "15" } = params;
  const result = await getUsageHistory({
    page: parseInt(page),
    limit: parseInt(limit),
  });
  const entries: UsageLog[] = result.data;
  const trBaseClass = `py-2.75 px-3.5 text-left border-b border-[var(--line)]`;
  const thBaseClass = `sticky-header text-xs font-semibold text-[var(--text-2)] whitespace-nowrap bg-[var(--surface)] ${trBaseClass}`;
  const currentFirstRecord =
    (result.pagination.page - 1) * result.pagination.limit + 1;
  const currentLastRecord = Math.min(
    result.pagination.page * result.pagination.limit,
    result.pagination.total
  );
  const totalRecords = result.pagination.total;

  return entries.length > 0 ? (
    <>
      <div className="bg-[var(--surface)] border border-[var(--line)] rounded overflow-x-auto full-height-footer">
        <table className="w-full border-collapse text-base">
          <thead>
            <tr>
              <th scope="col" className={`${thBaseClass}`}>
                Requested At
              </th>
              <th scope="col" className={`${thBaseClass}`}>
                Filter Params
              </th>
              <th scope="col" className={`${thBaseClass} text-right w-24`}>
                Filtered Total
              </th>
              <th scope="col" className={`${thBaseClass} text-right w-24`}>
                Entries Total
              </th>
              <th scope="col" className={`${thBaseClass} text-right w-24`}>
                Execution Time
              </th>
              <th scope="col" className={`${thBaseClass} text-right`}>
                Response
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} className="hover:bg-[var(--bg)]">
                <td className={`${trBaseClass} text-[var(--text-3)]`}>
                  {e.requestedAt.toLocaleDateString("en-US", {
                    hour12: false,
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    timeZoneName: "short",
                    fractionalSecondDigits: 3,
                  })}
                </td>
                <td className={`${trBaseClass}`}>
                  {e.filtered ? (
                    <>
                      <span>
                        <b>Words: </b>
                        {e.filterComparison === "more"
                          ? ">"
                          : e.filterComparison === "less_equal"
                            ? "<="
                            : "?"}{" "}
                        {e.filterWordCount} | <b>Ordered By:</b>{" "}
                        {e.filterOrderField} ({e.filterOrderBy})
                      </span>
                    </>
                  ) : (
                    "None, all entries returned"
                  )}
                </td>
                <td className={`${trBaseClass} text-right tabular-nums`}>
                  {e.filtered ? e.resultCount : "-"}
                </td>
                <td className={`${trBaseClass} text-right tabular-nums`}>
                  {e.entriesProcessed}
                </td>
                <td className={`${trBaseClass} text-right tabular-nums`}>
                  {e.executionTimeMs}ms
                </td>
                <td className={`${trBaseClass} text-right tabular-nums`}>
                  {e.success ? "Success" : `Failed: ${e.errorMessage}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-x-2 py-2.5 px-3.5 bg-[var(--line)]">
        <span>
          Showing <b>{currentFirstRecord}</b> - <b>{currentLastRecord}</b> of{" "}
          <b>{totalRecords}</b> entries
        </span>
        <Button
          size="sm"
          variant="tertiary"
          className="ml-auto"
          href={`/stats?page=${Math.max(result.pagination.page - 1, 1)}&limit=${result.pagination.limit}`}
        >
          Previous
        </Button>
        <Button
          size="sm"
          variant="tertiary"
          href={`/stats?page=${Math.min(result.pagination.page + 1, result.pagination.totalPages)}&limit=${result.pagination.limit}`}
        >
          Next
        </Button>
      </div>
    </>
  ) : (
    <EmptyTable title="No usage logs found." />
  );
}
