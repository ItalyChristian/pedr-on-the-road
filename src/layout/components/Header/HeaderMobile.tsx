"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import * as styles from "./mobile.css";
import type { HeaderMobileProps } from "./types";

export const HeaderMobile = ({ links, isOpen, onClose }: HeaderMobileProps) => {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isOpen) firstLinkRef.current?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <nav className={styles.menuMobileContainer} aria-label="Navegação mobile">
      {links.map((link, index) => (
        <Link
          key={link.id}
          ref={index === 0 ? firstLinkRef : undefined}
          href={link.link}
          className={styles.navLinkMobile}
          target={link.newTab ? "_blank" : "_self"}
          rel={link.newTab ? "noopener noreferrer" : undefined}
          onClick={onClose}
        >
          {link.children}
        </Link>
      ))}
    </nav>
  );
};
