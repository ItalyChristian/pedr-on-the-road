import Link from "next/link";
import { HeaderMobile } from "./HeaderMobile";
import { MobileMenuButton } from "./MobileMenuButton";
import * as styles from "./styles.css";
import type { HeaderProps } from "./types";

export const Header = ({ links }: HeaderProps) => {
  const homeLabel =
    links.length === 0 ? "Voltar para a página inicial" : "Início";

  return (
    <header className={styles.container}>
      <MobileMenuButton />

      {/* Nav desktop */}
      <nav className={styles.content} aria-label="Navegação principal">
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="Pedron por aí — página inicial"
        >
          Pedron por aí
        </Link>

        <div className={styles.navContainer}>
          <Link href="/" className={styles.navLink}>
            {homeLabel}
          </Link>
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.link}
              className={styles.navLink}
              target={link.newTab ? "_blank" : "_self"}
              rel={link.newTab ? "noopener noreferrer" : undefined}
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
