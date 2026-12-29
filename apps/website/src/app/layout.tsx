import { Bricolage_Grotesque } from "next/font/google";

import type { Metadata } from "next";

import "@/style/app.css";

interface IProps {
  children: React.ReactNode;
}

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: {
    default: "PuffinPal — Your money and your team, in one happy workspace",
    template: "%s — PuffinPal",
  },
  description: "Invoices, bills, payroll and leave, connected in one workspace.",
  icons: { icon: "/puffinpal-icon.svg" },
};

export default function RootLayout(props: Readonly<IProps>) {
  const { children } = props;

  return (
    <html lang="en" className={bricolage.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
