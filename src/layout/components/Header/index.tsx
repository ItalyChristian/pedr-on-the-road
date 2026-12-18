import Link from "next/link";
import data from "./data.json";
import { HeaderMobile } from "./HeaderMobile";
import { MobileMenuButton } from "./MobileMenuButton";
import * as styles from "./styles.css";
import type { HeaderProps } from "./types";

export const Header = ({ isMain }: HeaderProps) => {
  const homeLabel = isMain === true ? "Início" : "Voltar para a página inicial";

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
          <Link href="/" className={styles.navLink} aria-current="page">
            {!isMain && "←"} {homeLabel}
          </Link>

          {isMain === true ? (
            <>
              {data.menuAttributes.map((link, index) => (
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
            </>
          ) : null}
        </div>
      </nav>

      {/* Nav mobile */}
      <HeaderMobile links={data.menuAttributes} />
    </header>
  );
};
