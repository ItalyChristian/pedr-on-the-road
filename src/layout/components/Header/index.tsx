import Link from "next/link";
import { HeaderMobile } from "./HeaderMobile";
import { MobileMenuButton } from "./MobileMenuButton";
import * as styles from "./styles.css";
import type { HeaderProps } from "./types";

export const Header = ({ links }: HeaderProps) => {
  if (links.length === 0) return null;

  return (
    <header className={styles.container}>
      <MobileMenuButton />

      {/* Nav desktop */}
      <nav className={styles.content} aria-label="Navegação principal">
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="Pedron the Road — página inicial"
        >
          Pedron por aí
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
      <HeaderMobile links={links} />
    </header>
  );
};
