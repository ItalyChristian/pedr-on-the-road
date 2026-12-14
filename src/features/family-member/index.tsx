import { Section } from "@/src/shared/components/Section";
import { linkButtonTerracota } from "@/src/shared/styles/components/link-button.css";
import { flexColumn } from "@/src/shared/styles/grid-system.css";
import Image from "next/image";
import * as styles from "./styles.css";

export const FamilyMember = () => {
  return (
    <Section.Root id="father-section">
      <Section.Title text="Conheça Agnaldo Pedron" />

      <div className={styles.contentWrapper}>
        <div className={styles.imageContainer}>
          <Image
            src="/images/pedron.avif"
            alt="Agnaldo Pedron ao lado de um motorhome"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className={flexColumn} style={{ gap: "1rem", paddingTop: "2rem" }}>
          <span>
            <p className={styles.business}>
              Embaixador de marcas &amp; artesão de janelas para motorhomes
            </p>
          </span>

          <p>
            Com mais de 20 anos de estrada, o Sr. Jorge é referência quando o
            assunto é personalização e conforto em motorhomes. Como embaixador
            oficial, representa duas das marcas mais respeitadas do setor —
            sempre com a mesma paixão do primeiro dia.
          </p>
          <p>
            Além disso, produz artesanalmente janelas e outros artigos sob
            medida para motorhomes, unindo técnica e cuidado em cada peça.
          </p>

          <div className={styles.brands}>
            <span className={styles.brandTag}>Marca Parceira A</span>
            <span className={styles.brandTag}>Marca Parceira B</span>
          </div>

          <div className={styles.cardCta}>
            <p className={styles.cardCtaTitle}>Solicite um orçamento</p>
            <p className={styles.cardCtaText}>
              Quer uma janela personalizada ou um artigo sob medida para seu
              motorhome? Fale diretamente com a empresa do Sr. Jorge.
            </p>
            <a
              href="https://www.empresaexemplo.com.br"
              target="_blank"
              rel="noopener"
              className={linkButtonTerracota}
            >
              Visitar site da empresa
            </a>
          </div>
        </div>
      </div>
    </Section.Root>
  );
};
