import Image from "next/image";
import { FaTicket, FaWhatsapp } from "react-icons/fa6";
import { ImCalendar } from "react-icons/im";
import { MdLocationPin } from "react-icons/md";
import * as styles from "./event-hero.css";
import type { EventDetails } from "./types";

interface Props {
  event: EventDetails;
}

export function EventHero({ event }: Props) {
  return (
    <section className={styles.heroEditorial}>
      <div className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <div className={styles.eventBadge}>{event.badge}</div>
          <h1 className={styles.titulo}>{event.titulo}</h1>
          <p className={styles.descricao}>{event.descricaoRapida}</p>

          <div className={styles.eventMeta}>
            <div className={styles.metaItem}>
              <div className={styles.metaIcon}>
                <ImCalendar />
              </div>
              <div>
                <strong className={styles.metaTextStrong}>Quando</strong>
                <span className={styles.metaTextSpan}>{event.quando}</span>
              </div>
            </div>
            <div className={styles.metaItem}>
              <div className={styles.metaIcon}>
                <MdLocationPin />
              </div>
              <div>
                <strong className={styles.metaTextStrong}>Onde</strong>
                <span className={styles.metaTextSpan}>{event.onde}</span>
              </div>
            </div>
            <div className={styles.metaItem}>
              <div className={styles.metaIcon}>
                <FaTicket />
              </div>
              <div>
                <strong className={styles.metaTextStrong}>Investimento</strong>
                <span className={styles.metaTextSpan}>
                  {event.investimento}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.heroCta}>
            <a
              href={event.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnWhatsapp}
            >
              <FaWhatsapp />
              Fazer Inscrição
            </a>
            <a href="#programacao" className={styles.btnOutline}>
              Ver Programação
            </a>
          </div>
        </div>

        <div className={styles.heroImageWrapper}>
          <Image
            src={event.imagemUrl}
            alt={event.imagemAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
