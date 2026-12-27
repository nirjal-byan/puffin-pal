"use client";

import { CountryFlag } from "@/components/ui/country-flag";
import { Dropdown } from "@/components/ui/dropdown";
import { CURRENCIES, currencyDetails } from "@/lib/currencies";

export function CurrencyDropdown({
  value,
  onChange,
  codes = CURRENCIES.map((currency) => currency.code),
  codeOnly = false,
  searchable = true,
  name = "currency",
  label = "Currency",
  placeholder = "Select currency",
  disabled = false,
}: {
  value: string;
  onChange: (currency: string) => void;
  codes?: readonly string[];
  codeOnly?: boolean;
  searchable?: boolean;
  name?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  const listed = value && !codes.includes(value) ? [...codes, value] : codes;
  return (
    <Dropdown
      name={name}
      label={label}
      placeholder={placeholder}
      searchPlaceholder="Search currencies"
      searchable={searchable}
      value={value}
      onChange={onChange}
      disabled={disabled}
      options={listed.map((code) => {
        const currency = currencyDetails(code);
        return {
          value: code,
          label: codeOnly ? code : `${code} — ${currency.name}`,
          leading: <CountryFlag country={currency.country} />,
          ...(codeOnly ? {} : { detail: code }),
        };
      })}
    />
  );
}
