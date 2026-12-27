import { Section } from "@/src/shared/components/Section";
import { linkButtonTerracota } from "@/src/shared/styles/components/link-button.css";
import clsx from "clsx";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import * as styles from "./styles.css";

export const FamilyMember = () => {
  return (
    <Section.Root id="father-section">
      <Section.Title text="Conheça Aguinaldo Pedron" />

      <div className={styles.contentWrapper}>
        <div className={styles.imageContainer}>
          <Image
            src="/images/pedron.webp"
            alt="Aguinaldo Pedron dentro de seu motorhome"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.image}
          />
        </div>

        <div className={styles.descriptionContainer}>
          <span>
            <p className={styles.business}>
              Representante de marcas &amp; fabricante de peças e acessórios
              para motorhomes
            </p>
          </span>

          <p className={styles.descriptionTxt}>
            Com mais de 20 anos de estrada, Aguinaldo é referência quando o
            assunto é personalização e conforto em motorhomes. Como
            representante oficial, representa duas das marcas mais respeitadas
            do setor — sempre com a mesma paixão do primeiro dia.
          </p>
          <p className={styles.descriptionTxt}>
            Além disso, atua na fabricação industrial de janelas, claraboias,
            portas e suportes sob medida para motorhomes, unindo técnica e
            cuidado em cada peça.
          </p>

          <div className={styles.brands}>
            <span className={styles.brandTag}>Telamax</span>
            <span className={styles.brandTag}>Hent</span>
            <span className={styles.brandTag}>Armacell</span>
            <span className={styles.brandTag}>Alumifix</span>
          </div>

          <div className={styles.cardCta}>
            <p className={styles.cardCtaTitle}>Solicite um orçamento</p>
            <p className={styles.cardCtaText}>
              Quer personalizar um artigo para seu motorhome? Fale diretamente
              com o Aguinaldo pelo WhatsApp.
            </p>
            <a
              href="https://wa.me/5541996257276"
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(linkButtonTerracota, styles.contactButton)}
            >
              <FaWhatsapp size={16} className={styles.icon} />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Section.Root>
  );
};
