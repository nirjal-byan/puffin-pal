import { APP_URL } from "@/config/app";

const METRICS = [
  { label: "Invoiced", value: "$48,200" },
  { label: "Outstanding", value: "$12,640" },
  { label: "Expenses", value: "$9,315" },
];

const ACTIVITY = [
  { title: "Invoice INV-1042", detail: "Northwind Studio", status: "Paid" },
  { title: "Bill from Cedar Supply", detail: "Due in 6 days", status: "Approved" },
  { title: "December payroll", detail: "8 employees", status: "In review" },
];

export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <h1>
          Your business, <em>in one workspace.</em>
        </h1>
        <p>
          PuffinPal brings invoices, bills, expenses, your team and payroll together, so you can see
          where things stand without chasing spreadsheets.
        </p>
        <div className="hero-actions">
          <a className="button primary large" href={APP_URL}>
            Get started
          </a>
          <a className="button secondary large" href="#features">
            See what it does
          </a>
        </div>
      </div>
      <figure className="preview">
        <div className="preview-metrics">
          {METRICS.map((metric) => (
            <div key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
        <ul>
          {ACTIVITY.map((item) => (
            <li key={item.title}>
              <div>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
              <small>{item.status}</small>
            </li>
          ))}
        </ul>
        <figcaption>Illustration with sample data</figcaption>
      </figure>
    </section>
  );
}
