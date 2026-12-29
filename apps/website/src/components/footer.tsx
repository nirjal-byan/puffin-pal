import Image from "next/image";
import Link from "next/link";

import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/constants/navigation";

import BrandLogo from "./brand-logo";
import Container from "./container";

const Footer: React.FC = () => {
  return (
    <footer className="bg-page">
      <Container className="flex flex-col gap-10 pt-12 pb-8 lg:flex-row lg:justify-between lg:pt-16 lg:pb-12">
        <div className="flex flex-col items-start gap-4">
          <BrandLogo />
          <p className="text-body-m text-text-secondary">
            Your numbers.
            <br />
            One workspace.
          </p>
          <ul className="flex gap-4">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-5 items-center justify-center transition motion-safe:hover:-translate-y-1 motion-safe:hover:scale-115"
                >
                  <Image src={social.icon} alt="" width={social.width} height={social.height} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-[repeat(2,8.75rem)] gap-x-12 gap-y-8 whitespace-nowrap lg:flex lg:gap-20">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h3 className="text-label-l">{column.title}</h3>
              <ul className="flex flex-col gap-3 text-body-s text-text-secondary">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition-colors hover:text-primary-text">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="pb-2 lg:pb-4">
        <div className="flex flex-col gap-2 border-t border-border pt-4 text-body-s text-text-secondary lg:flex-row lg:justify-between lg:pt-5">
          <p>© {new Date().getFullYear()} PuffinPal. All rights reserved.</p>
          <p>Made for small and growing teams</p>
        </div>
      </Container>

      <div className="relative h-85 sm:aspect-12/5 sm:h-auto lg:aspect-7/2">
        <Image
          src="/images/footer-landscape.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 100vw, 160vw"
          className="object-cover object-right-bottom sm:object-bottom lg:object-[50%_53%]"
        />
        <div className="absolute inset-x-0 top-0 h-25 bg-linear-to-b from-page to-transparent lg:h-1/4" />
      </div>
    </footer>
  );
};

export default Footer;
