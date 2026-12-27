"use client";
import type { CountryCode } from "libphonenumber-js/max";
import { PHONE_COUNTRIES } from "@/lib/phone";
import { Dropdown } from "@/components/ui/dropdown";
import "flag-icons/css/flag-icons.min.css";
// Ascension Island and Tristan da Cunha are filed under Saint Helena in flag-icons.
const FLAG_CODES: Partial<Record<CountryCode, string>> = { AC: "sh-ac", TA: "sh-ta" };
const options = PHONE_COUNTRIES.map((item) => ({
  value: item.country,
  label: item.name,
  leading: <span className={`fi fi-${FLAG_CODES[item.country] ?? item.country.toLowerCase()}`} />,
  detail: `+${item.callingCode}`,
}));
export function CountryPicker({
  country,
  onChange,
}: {
  country: CountryCode;
  onChange: (country: CountryCode) => void;
}) {
  return (
    <Dropdown
      options={options}
      value={country}
      onChange={(next) => onChange(next as CountryCode)}
      name="phoneCountry"
      label="Phone country"
      searchPlaceholder="Search country or code"
      compact
    />
  );
}
