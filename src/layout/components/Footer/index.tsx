import { colors } from "@/src/shared/styles/colors.css";
import { ImFacebook2, ImInstagram } from "react-icons/im";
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
          <ImInstagram className={styles.icon} /> Instagram
        </a>
        <a
          href="https://www.facebook.com/aguinaldo.pedron"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <ImFacebook2 className={styles.icon} />
          Facebook
        </a>
        {/* <a href="#" className={styles.link}>
          💬 WhatsApp
        </a> */}
      </div>

      <p style={{ color: colors.iron, opacity: 0.9 }}>
        © 2026 Pedron Por Aí Eventos e Experiências · CNPJ: 00.000.000/0001-00
      </p>
    </footer>
  );
};
