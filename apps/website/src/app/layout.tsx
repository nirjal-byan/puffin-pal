import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const siteFont = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-site",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PuffinPal — Your business, in one workspace",
  description:
    "Invoices, bills, expenses, team records and payroll for small businesses, together in one workspace.",
  icons: { icon: "/puffinpal-icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={siteFont.variable}>{children}</body>
    </html>
  );
}
