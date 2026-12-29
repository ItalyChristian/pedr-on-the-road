import {
  linkButtonOutlinedSky,
  linkButtonSky,
} from "@/src/shared/styles/components/link-button.css";
import Image from "next/image";
import type { EventDetails } from "../../types";
import { EventInfo } from "../EventInfo/EventInfo";
import * as styles from "./event-hero.css";

interface Props {
  event: EventDetails;
}

export function EventHero({ event }: Props) {
  const isRegistrationOpen = event.card.vacancies === "Inscrições abertas";

  return (
    <section className={styles.heroEditorial}>
      <div className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <div className={styles.eventBadge}>{event.badge}</div>
          <h1 className={styles.titulo}>{event.title}</h1>
          <p className={styles.descricao}>{event.shortDescription}</p>

          <EventInfo
            when={event.when}
            where={event.where}
            investment={event.investment}
          />

          <div className={styles.heroCta}>
            {isRegistrationOpen ? (
              <a
                href={`/evento/${event.slug}/inscricao`}
                className={linkButtonSky}
              >
                Inscrever-se
              </a>
            ) : (
              <span
                className={styles.registrationClosedTooltip}
                title="Inscrições encerradas"
              >
                <button
                  type="button"
                  className={styles.registrationClosedButton}
                  disabled
                >
                  Inscrições encerradas
                </button>
              </span>
            )}
            <a href="#programacao" className={linkButtonOutlinedSky}>
              Ver Programação
            </a>
          </div>
        </div>

        <div className={styles.heroImageWrapper}>
          <Image
            src={event.imageUrl}
            alt={event.imageAlt}
            fill
            fetchPriority="high"
            sizes="(max-width: 900px) 100vw, 50vw"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
