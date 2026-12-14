"use client";

import { X } from "lucide-react";
import Link from "next/link";
import {
  buttonClose,
  icon,
  menuMobileContainer,
  navMobile,
  navLinkMobile,
} from "./mobile.css";
import type { HeaderMobileProps } from "./types";

export const HeaderMobile = ({ links }: HeaderMobileProps) => {
  return (
    <div
      id="mobile-menu"
      className={menuMobileContainer}
      popover="auto"
      role="dialog"
      aria-modal="true"
      aria-label="Menu mobile"
    >
      <button
        type="button"
        className={buttonClose}
        aria-label="Fechar menu"
        popoverTarget="mobile-menu"
        popoverTargetAction="hide"
      >
        <X className={icon} aria-hidden="true" stroke="#2a3f35" />
      </button>

      <nav className={navMobile} aria-label="Navegação mobile">
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.link}
            className={navLinkMobile}
            target={link.newTab ? "_blank" : "_self"}
            rel={link.newTab ? "noopener noreferrer" : undefined}
            onClick={() =>
              document.getElementById("mobile-menu")?.hidePopover()
            }
          >
            {link.children}
          </Link>
        ))}
      </nav>
    </div>
  );
};
