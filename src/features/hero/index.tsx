import {
  linkButtonOutlined,
  linkButtonTerracota,
} from "@/src/shared/styles/components/link-button.css";
import { flexCenter } from "@/src/shared/styles/grid-system.css";
import Link from "next/link";
import * as styles from "./styles.css";

export const Hero = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Encontros que movem histórias sobre rodas
        </h1>
        <p className={styles.description}>
          Somos a família Pedron — conectamos viajantes de motorhome da região
          em eventos memoráveis. Venha fazer parte dessa estrada.
        </p>

        <div className={flexCenter} style={{ gap: "1rem" }}>
          <Link href="#upcoming-events" className={linkButtonTerracota}>
            Ver próximos eventos
          </Link>

          <Link className={linkButtonOutlined} href="#previous-events">
            Eventos realizados
          </Link>
        </div>
      </div>
    </div>
  );
};
