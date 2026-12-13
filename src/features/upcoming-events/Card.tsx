import Link from "next/link";
import * as styles from "./card.css";
import type { EventCardProps } from "./types";

export const EventCard = ({
  title,
  location,
  description,
  day,
  monthYear,
  imageUrl,
  href,
  vacancies,
}: EventCardProps) => {
  return (
    <article className={styles.card}>
      <div
        className={styles.imageWrapper}
        style={{ backgroundImage: `url('${imageUrl}')` }}
        role="img"
        aria-label={`Foto do evento ${title}`}
      >
        <div className={styles.dataBadge} aria-hidden="true">
          <div className={styles.dataBadgeDay}>{day}</div>
          <div className={styles.dataBadgeMonth}>{monthYear}</div>
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.location}>{location}</div>
        <p className={styles.description}>{description}</p>

        <Link href={href} className={styles.inscriptionButton}>
          Fazer inscrição →
        </Link>

        <div className={styles.vacancies}>
          <span className={styles.vacanciesDot} aria-hidden="true" />
          {vacancies}
        </div>
      </div>
    </article>
  );
};
