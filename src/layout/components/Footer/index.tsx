import { colors } from "@/src/shared/styles/colors.css";
import { AiOutlineFacebook } from "react-icons/ai";
import { CiInstagram } from "react-icons/ci";
import * as styles from "./styles.css";

export const Footer = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.links}>
        <a href="#" className={styles.link}>
          <CiInstagram className={styles.icon} /> Instagram
        </a>
        <a href="#" className={styles.link}>
          <AiOutlineFacebook className={styles.icon} /> Facebook
        </a>
        {/* <a href="#" className={styles.link}>
          💬 WhatsApp
        </a> */}
      </div>

      <p style={{ color: colors.quillGrey, opacity: 0.9 }}>
        © 2026 Pedron Por Aí Eventos e Experiências · CNPJ: 00.000.000/0001-00
      </p>
    </footer>
  );
};
