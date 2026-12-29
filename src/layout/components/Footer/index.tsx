import { colors } from "@/src/shared/styles/colors.css";
import { currentYear } from "@/src/shared/utils/constants";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import * as styles from "./styles.css";

export const Footer = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a
              href="/"
              className={styles.logo}
              aria-label="Pedron por aí — página inicial"
            >
              Pedron
              <span className={styles.logoSub}>por aí</span>
            </a>
            <p className={styles.brandText}>
              Encontros de motorhome que conectam famílias e viajantes no Sul do
              Brasil.
            </p>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Contato</p>
            <ul className={styles.list}>
              <li style={{ color: colors.platinum }}>
                WhatsApp: (41) 99625-7276
              </li>
              <li style={{ color: colors.platinum }}>pedronporai@gmail.com</li>
              <li style={{ color: colors.platinum }}>Campo Largo — PR</li>
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Redes sociais</p>
            <div className={styles.socialRow}>
              <a
                href="https://www.instagram.com/pedronporai"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Instagram"
              >
                <FaInstagram className={styles.socialIcon} />
              </a>
              <a
                href="https://www.facebook.com/aguinaldo.pedron"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Facebook"
              >
                <FaFacebookF className={styles.socialIcon} />
              </a>
              <a
                href="https://www.youtube.com/@pedronporai1402"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="YouTube"
              >
                <FaYoutube className={styles.socialIcon} />
              </a>
              <a
                href="https://www.tiktok.com/@pedronporai"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="TikTok"
              >
                <FaTiktok className={styles.socialIcon} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span className={styles.copyright}>
            <span className={styles.bottomDivider} aria-hidden="true" />©{" "}
            {currentYear} Pedron Por Aí Eventos e Experiências · CNPJ:
            00.000.000/0001-00
          </span>
          <span className={styles.tagline}>
            Desenvolvido por GO! On Development
          </span>
        </div>
      </div>
    </footer>
  );
};
