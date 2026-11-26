import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { Dropdown } from "@/components/ui/dropdown";
import { DebouncedSearch } from "@/components/ui/debounced-search";
import type { AccountsPayableApi, PayablesView } from "../types";
import type { PageFilters } from "../hooks/use-paged-records";
import { VendorPicker } from "./vendor-picker";
const SORT_LABELS: Record<string, string> = {
  name: "Vendor name",
  createdAt: "Created date",
  dueDate: "Due date",
  issueDate: "Issue date",
  totalAmount: "Bill amount",
  balance: "Outstanding balance",
};
const STATUSES = ["DRAFT", "PENDING_APPROVAL", "APPROVED", "REJECTED", "VOIDED"];
const SETTLEMENTS = ["UNPAID", "PARTIALLY_PAID", "PAID"];
const sentence = (value: string) =>
  value.charAt(0) + value.slice(1).toLowerCase().replaceAll("_", " ");
const choices = (all: string, values: string[]) => [
  { value: "", label: all },
  ...values.map((value) => ({ value, label: sentence(value) })),
];

export function PayablesFilters({
  view,
  filters,
  onChange,
  api,
  canReadVendors,
}: {
  view: PayablesView;
  filters: PageFilters;
  onChange: (value: PageFilters) => void;
  api: AccountsPayableApi;
  canReadVendors: boolean;
}) {
  const [searchEpoch, setSearchEpoch] = useState(0);
  const field = (key: string, value: string) => onChange({ ...filters, [key]: value });
  return (
    <section className="panel" aria-label="Accounts payable filters">
      <div className="filter-grid">
        <label>
          Search
          <DebouncedSearch
            key={`${view}:${searchEpoch}`}
            label={view === "vendors" ? "Search vendors" : "Search bills"}
            value={filters.search ?? ""}
            placeholder={
              view === "vendors" ? "Name, email or phone" : "Number, vendor or description"
            }
            onChange={(value) => field("search", value)}
          />
        </label>
        {view === "vendors" ? (
          <label>
            Vendor status
            <Dropdown
              name="vendorStatus"
              label="Vendor status"
              searchable={false}
              value={filters.active ?? ""}
              onChange={(value) => field("active", value)}
              options={[
                { value: "", label: "All vendors" },
                { value: "true", label: "Active" },
                { value: "false", label: "Archived" },
              ]}
            />
          </label>
        ) : (
          <>
            <label>
              Approval status
              <Dropdown
                name="approvalStatus"
                label="Approval status"
                searchable={false}
                value={filters.status ?? ""}
                onChange={(value) => field("status", value)}
                options={choices("All statuses", STATUSES)}
              />
            </label>
            <label>
              Payment status
              <Dropdown
                name="settlementStatus"
                label="Payment status"
                searchable={false}
                value={filters.settlementStatus ?? ""}
                onChange={(value) => field("settlementStatus", value)}
                options={choices("All payments", SETTLEMENTS)}
              />
            </label>
            <label>
              Due from
              <DatePicker
                ariaLabel="Due from"
                value={filters.from ?? ""}
                onChange={(value) => field("from", value)}
              />
            </label>
            <label>
              Due through
              <DatePicker
                ariaLabel="Due through"
                value={filters.to ?? ""}
                min={filters.from}
                onChange={(value) => field("to", value)}
              />
            </label>
            {canReadVendors && (
              <VendorPicker
                api={api}
                includeArchived
                emptyLabel="All vendors"
                value={filters.vendorId ?? ""}
                onChange={(value) => field("vendorId", value)}
              />
            )}
          </>
        )}
        <label>
          Sort by
          <Dropdown
            name="sort"
            label="Sort by"
            searchable={false}
            value={filters.sort ?? (view === "vendors" ? "name" : "dueDate")}
            onChange={(value) => field("sort", value)}
            options={(view === "vendors"
              ? ["name", "createdAt"]
              : ["dueDate", "issueDate", "totalAmount", "balance"]
            ).map((value) => ({ value, label: SORT_LABELS[value]! }))}
          />
        </label>
        <label>
          Order
          <Dropdown
            name="order"
            label="Order"
            searchable={false}
            value={filters.order ?? "asc"}
            onChange={(value) => field("order", value)}
            options={[
              { value: "asc", label: "Ascending" },
              { value: "desc", label: "Descending" },
            ]}
          />
        </label>
        <div className="filter-grid-actions">
          <button
            type="button"
            className="button secondary"
            onClick={() => {
              setSearchEpoch((value) => value + 1);
              onChange({ sort: view === "vendors" ? "name" : "dueDate", order: "asc" });
            }}
          >
            Clear filters
          </button>
        </div>
      </div>
    </section>
  );
}
