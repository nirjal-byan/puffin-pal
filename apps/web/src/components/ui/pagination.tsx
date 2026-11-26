import { Dropdown } from "./dropdown";
export function Pagination({
  total,
  offset,
  limit,
  count,
  loading,
  onOffset,
  onLimit,
  label = "Records",
}: {
  total: number;
  offset: number;
  limit: number;
  count: number;
  loading: boolean;
  onOffset: (value: number) => void;
  onLimit: (value: number) => void;
  label?: string;
}) {
  return (
    <nav className="pagination" aria-label={`${label} pagination`}>
      <span aria-live="polite">
        {total
          ? `${offset + 1}–${Math.min(offset + count, total)} of ${total} · Page ${Math.floor(offset / limit) + 1} of ${Math.max(1, Math.ceil(total / limit))}`
          : "No matching records"}
      </span>
      <div className="pagination-size">
        <span>Rows per page</span>
        <Dropdown
          name="pageSize"
          label={`${label} page size`}
          searchable={false}
          disabled={loading}
          value={String(limit)}
          onChange={(value) => onLimit(Number(value))}
          options={[10, 20, 50, 100].map((size) => ({ value: String(size), label: String(size) }))}
        />
      </div>
      <div>
        <button
          type="button"
          className="button secondary compact"
          disabled={loading || offset === 0}
          onClick={() => onOffset(Math.max(0, offset - limit))}
        >
          Previous
        </button>
        <button
          type="button"
          className="button secondary compact"
          disabled={loading || offset + limit >= total}
          onClick={() => onOffset(offset + limit)}
        >
          Next
        </button>
      </div>
    </nav>
  );
}
