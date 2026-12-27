import "flag-icons/css/flag-icons.min.css";

const FLAG_FILES: Record<string, string> = { AC: "sh-ac", TA: "sh-ta" };

export function CountryFlag({ country }: { country?: string }) {
  if (!country) return <span aria-hidden="true">🌐</span>;
  return (
    <span aria-hidden="true" className={`fi fi-${FLAG_FILES[country] ?? country.toLowerCase()}`} />
  );
}
