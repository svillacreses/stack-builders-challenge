import Form from "next/form";
import { FilterParams } from "@/domain/filter.types";
import { executeFilter } from "@/modules/filters/filters.service";
import { HackerNewsEntry } from "@/modules/crawler/crawler.schema";
import { crawlHackerNews } from "@/modules/crawler/crawler.service";
import Button from "@/components/ui/Button";
import EmptyTable from "@/components/ui/EmptyTable";

interface FilterProps {
  params: FilterParams;
}

export async function EntriesTable({ params }: FilterProps) {
  let entries: HackerNewsEntry[] = [];
  const { filtered, word_amount, comparison, order_by, order } = params;

  entries = await executeFilter({
    filtered,
    word_amount,
    comparison,
    order_by,
    order,
  });

  const trBaseClass = `py-2.75 px-3.5 text-left border-b border-[var(--line)]`;
  const thBaseClass = `sticky-table-header text-xs font-semibold text-[var(--text-2)] whitespace-nowrap bg-[var(--surface)] ${trBaseClass}`;

  return entries.length > 0 ? (
    <div className="bg-[var(--surface)] border border-[var(--line)] rounded overflow-x-auto full-height">
      <Form
        action="/"
        className="flex items-center gap-3 p-3.5 sticky-header bg-[var(--surface)]"
      >
        <input type="hidden" name="filtered" value="1" />
        <span>Filter{filtered === "1" && "ed"} by</span>
        <select
          id="word-count-filter"
          name="comparison"
          defaultValue={comparison || "more"}
        >
          <option value="more">More than (&gt;)</option>
          <option value="less_equal">Less than (&lt;=)</option>
        </select>
        <input
          id="word-count-amount"
          min="0"
          max="99"
          type="number"
          className="w-8"
          name="word_amount"
          defaultValue={word_amount || "5"}
        />
        <span>words in the title, ordered by</span>
        <select
          id="order-by-field"
          name="order_by"
          defaultValue={order_by || "comments"}
        >
          <option value="comments">Comments</option>
          <option value="points">Points</option>
        </select>
        <select
          id="order-by-filter"
          name="order"
          defaultValue={order || "desc"}
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
        <Button
          size="sm"
          type="submit"
          variant={filtered !== "1" ? "primary" : "secondary"}
        >
          Apply
        </Button>
        <Button
          href="/"
          size="sm"
          variant={filtered === "1" ? "primary" : "secondary"}
        >
          Reset
        </Button>
      </Form>
      <table className="w-full border-collapse text-base">
        <thead>
          <tr>
            <th scope="col" className={`${thBaseClass} w-12`}>
              #
            </th>
            <th scope="col" className={`${thBaseClass}`}>
              Title
            </th>
            <th scope="col" className={`${thBaseClass} text-right w-24`}>
              Points
            </th>
            <th scope="col" className={`${thBaseClass} text-right w-24`}>
              Comments
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.id} className="hover:bg-[var(--bg)]">
              <td className={`${trBaseClass} text-[var(--text-3)]`}>
                {e.rank}
              </td>
              <td className={`${trBaseClass}`}>{e.title}</td>
              <td className={`${trBaseClass} text-right tabular-nums`}>
                {e.points}
              </td>
              <td className={`${trBaseClass} text-right tabular-nums`}>
                {e.comments}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : filtered === "1" ? (
    <EmptyTable
      title="No entries match these filters"
      message="Please try again with different parameters"
      extra={
        <Button size="sm" href="/">
          Show all entries
        </Button>
      }
    />
  ) : (
    <EmptyTable />
  );
}
