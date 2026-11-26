import { useState } from "react";
import { Dropdown } from "@/components/ui/dropdown";
import { DebouncedSearch } from "@/components/ui/debounced-search";
import { usePagedRecords } from "../hooks/use-paged-records";
import { Pagination } from "@/components/ui/pagination";
import type { AccountsPayableApi, Vendor } from "../types";
export function VendorPicker({
  api,
  value,
  onChange,
  selectedName,
  includeArchived = false,
  emptyLabel = "Choose a vendor",
}: {
  api: AccountsPayableApi;
  value: string;
  onChange: (id: string, vendor?: Vendor) => void;
  selectedName?: string;
  includeArchived?: boolean;
  emptyLabel?: string;
}) {
  const [chosenLabel, setChosenLabel] = useState(selectedName ?? "");
  const records = usePagedRecords<Vendor>(api, "/vendors", {
    active: includeArchived ? "" : "true",
    sort: "name",
    order: "asc",
  });
  // Search and paging appear only when the vendors do not fit in one list.
  const searchable = Boolean(records.filters.search) || records.page.total > records.limit;
  const options = [
    { value: "", label: emptyLabel },
    ...(value && !records.page.items.some((vendor) => vendor.id === value)
      ? [{ value, label: selectedName || chosenLabel || "Current vendor" }]
      : []),
    ...records.page.items.map((vendor) => ({
      value: vendor.id,
      label: `${vendor.displayName || vendor.name}${vendor.active ? "" : " (archived)"}`,
    })),
  ];
  return (
    <div className="form-field vendor-picker" role="group" aria-label="Vendor selection">
      <span>Vendor</span>
      {searchable && (
        <DebouncedSearch
          label="Search vendor choices"
          placeholder="Search vendors"
          value={records.filters.search ?? ""}
          onChange={(search) => records.setFilters({ ...records.filters, search })}
        />
      )}
      <Dropdown
        name="vendor"
        label="Vendor"
        searchable={false}
        value={value}
        options={options}
        onChange={(next) => {
          const vendor = records.page.items.find((item) => item.id === next);
          setChosenLabel(vendor?.displayName || vendor?.name || selectedName || "");
          onChange(next, vendor);
        }}
      />
      {records.loading && <p role="status">Loading vendors…</p>}
      {records.error && (
        <p role="alert">
          {records.error}{" "}
          <button type="button" className="text-button" onClick={() => void records.reload()}>
            Retry
          </button>
        </p>
      )}
      {records.page.total > records.limit && (
        <Pagination
          label="Vendor choices"
          {...{
            total: records.page.total,
            offset: records.offset,
            limit: records.limit,
            count: records.page.items.length,
            loading: records.loading,
          }}
          onOffset={records.setOffset}
          onLimit={records.setLimit}
        />
      )}
    </div>
  );
}
