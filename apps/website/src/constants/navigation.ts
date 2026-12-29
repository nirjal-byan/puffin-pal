import { APP_URL } from "@/config/app";

export interface NavigationLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavigationLink[] = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: { title: string; links: NavigationLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Log in", href: APP_URL },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help", href: "/help" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "#", icon: "/svgs/instagram.svg", width: 18, height: 18 },
  { label: "LinkedIn", href: "#", icon: "/svgs/linkedin.svg", width: 18, height: 18 },
  { label: "YouTube", href: "#", icon: "/svgs/youtube.svg", width: 20, height: 15 },
];
