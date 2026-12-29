import Image from "next/image";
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
  const isRegistrationOpen = vacancies === "Inscrições abertas";

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={imageUrl}
          alt={`Motorhomes reunidos no evento ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1180px) 50vw, 380px"
          style={{ objectFit: "cover" }}
        />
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
          Ver detalhes deste evento
        </Link>

        <div className={styles.vacancies}>
          <span
            className={`${styles.vacanciesDot} ${
              styles.vacanciesDotStatus[
                isRegistrationOpen ? "open" : "closed"
              ]
            }`}
            aria-hidden="true"
          />
          {vacancies}
        </div>
      </div>
    </article>
  );
};
