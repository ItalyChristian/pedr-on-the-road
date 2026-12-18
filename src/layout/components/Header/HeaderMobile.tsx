"use client";

import { colors } from "@/src/shared/styles/colors.css";
import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import {
  buttonClose,
  icon,
  menuMobileContainer,
  mobileLogoLink,
  navLinkMobile,
  navMobile,
} from "./mobile.css";
import type { HeaderMobileProps } from "./types";

export const HeaderMobile = ({ links }: HeaderMobileProps) => {
  const homeLabel =
    links.length === 0 ? "Início" : "Voltar para a página inicial";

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
        <X className={icon} aria-hidden="true" stroke={colors.darkGreen} />
      </button>

      <Link
        href="/"
        className={mobileLogoLink}
        aria-label="Pedron por aí — página inicial"
      >
        Pedron por aí
      </Link>

      <nav className={navMobile} aria-label="Navegação mobile">
        <Link
          href="/"
          className={navLinkMobile}
          onClick={() => document.getElementById("mobile-menu")?.hidePopover()}
        >
          {!homeLabel && <ArrowLeft />} {homeLabel}
        </Link>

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
