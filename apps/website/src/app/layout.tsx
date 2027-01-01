import { Bricolage_Grotesque } from "next/font/google";

import { MotionProvider } from "@/components";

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
    default: "All-in-One Business Platform - Invoicing, Payroll & Leave | PuffinPal",
    template: "%s | PuffinPal",
  },
  description: "Invoices, bills, payroll and leave, connected in one workspace.",
  icons: { icon: "/puffinpal-icon.svg" },
};

export default function RootLayout(props: Readonly<IProps>) {
  const { children } = props;

  return (
    <html lang="en" className={bricolage.variable}>
      <body className="font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
