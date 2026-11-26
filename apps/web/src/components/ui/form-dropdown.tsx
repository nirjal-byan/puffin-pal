"use client";
import { useState } from "react";
import { Dropdown, type DropdownOption } from "./dropdown";

export function FormDropdown({
  name,
  label,
  defaultValue,
  options,
  disabled,
}: {
  name: string;
  label: string;
  defaultValue: string;
  options: DropdownOption[];
  disabled?: boolean;
}) {
  const [value, setValue] = useState(defaultValue);
  return (
    <Dropdown
      name={name}
      label={label}
      searchable={false}
      disabled={disabled}
      value={value}
      onChange={setValue}
      options={options}
    />
  );
}
