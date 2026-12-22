import { currentYear } from "@/src/shared/utils/constants";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import * as styles from "./styles.css";

export const Footer = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.links}>
        <a
          href="https://www.instagram.com/pedronporai"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <FaInstagram className={styles.icon} /> Instagram
        </a>
        <a
          href="https://www.facebook.com/aguinaldo.pedron"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <FaFacebookF className={styles.icon} />
          Facebook
        </a>
        <a
          href="https://www.youtube.com/@pedronporai1402"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <FaYoutube className={styles.icon} />
          Youtube
        </a>
        <a
          href="https://www.tiktok.com/@pedronporai"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <FaTiktok className={styles.icon} />
          Tiktok
        </a>
      </div>

      <p className={styles.bottom}>
        © {currentYear} Pedron Por Aí Eventos e Experiências · CNPJ:
        00.000.000/0001-00
      </p>
    </footer>
  );
};
