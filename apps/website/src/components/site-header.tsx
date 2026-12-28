import Image from "next/image";
import { APP_URL } from "@/config/app";
import { NAV_LINKS } from "@/constants/content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <a href="#top" aria-label="PuffinPal home">
          <Image src="/puffinpal-mark.png" alt="" width={44} height={44} priority />
        </a>
        <nav aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="button primary" href={APP_URL}>
          Sign in
        </a>
      </div>
    </header>
  );
}
