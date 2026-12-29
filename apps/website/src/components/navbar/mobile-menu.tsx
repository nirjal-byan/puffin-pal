"use client";

import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { APP_URL } from "@/config/app";
import { NAV_LINKS } from "@/constants/navigation";

import Button from "../button";

const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="flex cursor-pointer transition motion-safe:hover:scale-110 motion-safe:active:scale-95"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <X aria-hidden="true" size={24} />
        ) : (
          <Image src="/svgs/menu.svg" alt="" width={24} height={24} />
        )}
      </button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full mt-2 flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-card"
        >
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-label-l" onClick={close}>
              {link.label}
            </Link>
          ))}
          <Link href={APP_URL} className="text-label-l" onClick={close}>
            Log in
          </Link>
          <Button href={APP_URL} variant="glow">
            Get started
          </Button>
        </div>
      )}
    </div>
  );
};

export default MobileMenu;
