import { Section } from "@/src/shared/components/Section";
import Image from "next/image";
import familia from "./familia.avif";
import * as styles from "./styles.css";

export const About = () => {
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
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <span style={{ display: "flex", flexDirection: "column" }}>
          <h3 className={styles.subheading}>
            Uma família, uma estrada, uma paixão
          </h3>

          <p>
            Há mais de 15 anos o <strong>Pedron</strong> percorre estradas{' '}
            <strong>por aí</strong> em busca de novos horizontes. O que começou
            como uma viagem de fim de semana se transformou em um estilo de vida
            — e, mais tarde, em uma missão de conectar pessoas.
          </p>
          <p>
            Cada encontro organizado nasce do carinho por essa comunidade de
            viajantes. Acreditamos que um motorhome é mais do que um veículo: é
            uma porta para histórias, amizades e lugares que ficam para sempre.
          </p>
          <p>
            Hoje, somos reconhecidos regionalmente pelos encontros acolhedores e
            organizados que realizamos ao longo do ano.
          </p>
        </span>
      </div>
    </Section.Root>
  );
};
