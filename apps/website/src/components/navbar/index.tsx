import Link from "next/link";

import { APP_URL } from "@/config/app";
import { NAV_LINKS } from "@/constants/navigation";

import BrandLogo from "../brand-logo";
import Button from "../button";

import MobileMenu from "./mobile-menu";

const Navbar: React.FC = () => {
  return (
    <header className="absolute inset-x-0 top-0 z-20 px-6 pt-4 md:pt-6">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-270 items-center justify-between rounded-full border border-border bg-surface px-4 py-2 shadow-card md:py-3"
      >
        <BrandLogo />

        <ul className="hidden gap-8 text-label-m md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition-colors hover:text-primary-text">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <Link href={APP_URL} className="text-label-m transition-colors hover:text-primary-text">
            Log in
          </Link>
          <Button href={APP_URL} variant="glow">
            Get started
          </Button>
        </div>

        <MobileMenu />
      </nav>
    </header>
  );
};

export default Navbar;
