export const CURRENCIES = [
  { code: "USD", country: "US", name: "US Dollar" },
  { code: "EUR", country: "EU", name: "Euro" },
  { code: "GBP", country: "GB", name: "British Pound" },
  { code: "NPR", country: "NP", name: "Nepalese Rupee" },
  { code: "INR", country: "IN", name: "Indian Rupee" },
  { code: "AUD", country: "AU", name: "Australian Dollar" },
  { code: "CAD", country: "CA", name: "Canadian Dollar" },
  { code: "JPY", country: "JP", name: "Japanese Yen" },
  { code: "CNY", country: "CN", name: "Chinese Yuan" },
  { code: "CHF", country: "CH", name: "Swiss Franc" },
  { code: "SGD", country: "SG", name: "Singapore Dollar" },
  { code: "AED", country: "AE", name: "UAE Dirham" },
] as const;

export function currencyDetails(code: string) {
  return (
    CURRENCIES.find((currency) => currency.code === code) ?? {
      code,
      country: undefined,
      name: code,
    }
  );
}
