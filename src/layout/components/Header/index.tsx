"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { HeaderMobile } from "./HeaderMobile";
import { buttonBurger, icon } from "./mobile.css";
import * as styles from "./styles.css";
import type { HeaderProps } from "./types";
import { useMobileSectionIconColor } from "./useMobileSectionIconColor";

export const Header = ({ links }: HeaderProps) => {
  const [visible, setVisible] = useState(false);
  const iconColor = useMobileSectionIconColor();
  const menuId = useId();

  // Trava o scroll do body quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  // Fecha com ESC
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  if (links.length === 0) return null;

  return (
    <header className={styles.container}>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className={buttonBurger}
        aria-label={visible ? "Fechar menu" : "Abrir menu"}
        aria-expanded={visible}
        aria-controls={menuId}
      >
        {visible ? (
          <X
            className={icon}
            aria-hidden="true"
            stroke="#2a3f35"
          />
        ) : (
          <Menu
            className={icon}
            aria-hidden="true"
            stroke={iconColor}
          />
        )}
      </button>

      {/* Nav desktop */}
      <nav className={styles.content} aria-label="Navegação principal">
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="Pedron the Road — página inicial"
        >
          Pedr<span className={styles.logoOn}>on</span>{" "}
          <span className={styles.logoSub}>the Road</span>
        </Link>

        <div className={styles.navContainer}>
          {links.map((link, index) => (
            <Link
              key={link.id}
              href={link.link}
              className={styles.navLink}
              target={link.newTab ? "_blank" : "_self"}
              rel={link.newTab ? "noopener noreferrer" : undefined}
              aria-current={index === 0 ? "page" : undefined}
            >
              {link.children}
            </Link>
          ))}
        </div>
      </nav>

      {/* Nav mobile */}
      <div id={menuId}>
        <HeaderMobile
          links={links}
          isOpen={visible}
          onClose={() => setVisible(false)}
        />
      </div>
    </header>
  );
};
