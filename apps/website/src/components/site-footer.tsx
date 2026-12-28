import Image from "next/image";
import { NAV_LINKS } from "@/constants/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <Image src="/puffinpal-mark.png" alt="PuffinPal" width={36} height={36} />
        <nav aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <small>A portfolio project</small>
      </div>
    </footer>
  );
}
