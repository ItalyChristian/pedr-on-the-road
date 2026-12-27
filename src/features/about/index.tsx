import { Section } from "@/src/shared/components/Section";
import { currentYear } from "@/src/shared/utils/constants";
import Image from "next/image";
import familia from "./familia.webp";
import * as styles from "./styles.css";

export const About = () => {
  const totalYears = currentYear - 1999;

  return (
    <Section.Root id="about" backgroundColor="linen">
      <Section.Title text="Sobre nós" />

      <div className={styles.grid}>
        <div className={styles.imageContainer}>
          <Image
            src={familia}
            alt="Família Pedron reunida na praia"
            width={900}
            height={600}
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.image}
          />
        </div>

        <span style={{ display: "flex", flexDirection: "column" }}>
          <h3 className={styles.subheading}>
            Uma família, uma estrada, uma paixão
          </h3>

          <p style={{ textAlign: "justify" }}>
            Há {totalYears} anos a família <strong>Pedron</strong> percorre
            estradas <strong>por aí</strong> em busca de novos horizontes. O que
            começou como uma viagem de fim de semana se transformou em um estilo
            de vida — e, mais tarde, em uma missão de conectar pessoas.
          </p>
          <p style={{ textAlign: "justify" }}>
            Cada encontro organizado nasce do carinho por essa comunidade de
            viajantes. Acreditamos que um motorhome é mais do que um veículo: é
            uma porta para histórias, amizades e lugares que ficam para sempre.
          </p>
          <p style={{ textAlign: "justify" }}>
            Hoje, somos reconhecidos nacionalmente pelos encontros acolhedores e
            organizados que realizamos ao longo do ano.
          </p>
        </span>
      </div>
    </Section.Root>
  );
};
