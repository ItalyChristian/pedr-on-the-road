import {
  buttonsContainer,
  linkButtonOutlinedWhite,
  linkButtonTerracota,
} from "@/src/shared/styles/components/link-button.css";
import Link from "next/link";
import * as styles from "./styles.css";

export const Hero = () => {
  return (
    <div id="hero" className={styles.wrapper}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Conectando Pessoas, Caminhos e Histórias
        </h1>
        <p className={styles.description}>
          Somos a família Pedron — conectamos viajantes de motorhome de todo o
          Brasil em eventos memoráveis. Venha fazer parte dessa estrada.
        </p>

        <div className={buttonsContainer}>
          <Link href="#upcoming-events" className={linkButtonTerracota}>
            Ver próximos eventos
          </Link>

          <Link className={linkButtonOutlinedWhite} href="#previous-events">
            Eventos realizados
          </Link>
        </div>
      </div>
    </div>
  );
};
