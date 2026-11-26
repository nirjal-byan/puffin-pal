import { useEffect, useRef } from "react";
import type { Permission } from "@puffinpal/permissions";
import { DatePicker } from "@/components/ui/date-picker";
import { Dropdown } from "@/components/ui/dropdown";
import { Pagination } from "@/components/ui/pagination";
import { usePagedRecords } from "../hooks/use-paged-records";
import { BillPaymentsTable } from "./bill-payments-table";
import type { AccountsPayableApi, PayablePayment } from "../types";
export function PagedPayments({
  api,
  path,
  permissions,
  onReverse,
  canReverse,
  caption = "Payment history",
  revision = 0,
}: {
  api: AccountsPayableApi;
  path: string;
  permissions: readonly Permission[];
  onReverse: (payment: PayablePayment) => void;
  canReverse?: (payment: PayablePayment) => boolean;
  caption?: string;
  revision?: number;
}) {
  const records = usePagedRecords<PayablePayment>(api, path, {
    paginated: "true",
    sort: "paymentDate",
    order: "desc",
  });
  const { reload } = records;
  const previous = useRef(revision);
  useEffect(() => {
    if (previous.current !== revision) {
      previous.current = revision;
      void reload();
    }
  }, [revision, reload]);
  return (
    <section aria-label={caption} aria-busy={records.loading}>
      <div className="filter-grid filter-grid-flush">
        <label>
          Payment method
          <Dropdown
            name="method"
            label="Payment method"
            searchable={false}
            value={records.filters.method ?? ""}
            onChange={(method) => records.setFilters({ ...records.filters, method })}
            options={[
              { value: "", label: "All methods" },
              { value: "BANK_TRANSFER", label: "Bank transfer" },
              { value: "CASH", label: "Cash" },
              { value: "CARD", label: "Card" },
              { value: "CHEQUE", label: "Cheque" },
              { value: "OTHER", label: "Other" },
            ]}
          />
        </label>
        <label>
          Reversal state
          <Dropdown
            name="reversalState"
            label="Reversal state"
            searchable={false}
            value={records.filters.reversalState ?? "ALL"}
            onChange={(reversalState) => records.setFilters({ ...records.filters, reversalState })}
            options={[
              { value: "ALL", label: "All" },
              { value: "ACTIVE", label: "Active" },
              { value: "REVERSED", label: "Reversed" },
            ]}
          />
        </label>
        <label>
          Paid from
          <DatePicker
            ariaLabel="Paid from"
            value={records.filters.from ?? ""}
            onChange={(from) => records.setFilters({ ...records.filters, from })}
          />
        </label>
        <label>
          Paid through
          <DatePicker
            ariaLabel="Paid through"
            value={records.filters.to ?? ""}
            min={records.filters.from}
            onChange={(to) => records.setFilters({ ...records.filters, to })}
          />
        </label>
        <label>
          Order
          <Dropdown
            name="paymentOrder"
            label="Order"
            searchable={false}
            value={records.filters.order ?? "desc"}
            onChange={(order) => records.setFilters({ ...records.filters, order })}
            options={[
              { value: "desc", label: "Newest first" },
              { value: "asc", label: "Oldest first" },
            ]}
          />
        </label>
        <div className="filter-grid-actions">
          <button
            type="button"
            className="button secondary"
            onClick={() =>
              records.setFilters({ paginated: "true", sort: "paymentDate", order: "desc" })
            }
          >
            Clear history filters
          </button>
        </div>
      </div>
      {records.loading && <p role="status">Loading payment history…</p>}
      {records.error && (
        <p role="alert">
          {records.error}{" "}
          <button type="button" onClick={() => void records.reload()}>
            Retry history
          </button>
        </p>
      )}
      <BillPaymentsTable
        payments={records.page.items}
        permissions={permissions}
        busy={records.loading}
        onReverse={onReverse}
        canReverse={canReverse}
        caption={caption}
        emptyMessage={
          Object.entries(records.filters).some(
            ([key, value]) =>
              !["paginated", "sort", "order"].includes(key) && !!value && value !== "ALL",
          )
            ? "No payments match these filters."
            : "No payments recorded."
        }
      />
      <Pagination
        label={caption}
        total={records.page.total}
        offset={records.offset}
        limit={records.limit}
        count={records.page.items.length}
        loading={records.loading}
        onOffset={records.setOffset}
        onLimit={records.setLimit}
      />
    </section>
  );
}
