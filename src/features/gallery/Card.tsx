import Image from "next/image";
import Link from "next/link";
import * as styles from "./card.css";
import type { GalleryCardProps } from "./types";

export const GalleryImageCard = ({
  title,
  date,
  imageUrl,
  href,
}: GalleryCardProps) => {
  // 1. O conteúdo visual do card
  const cardVisual = (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={imageUrl}
          alt={`Foto do evento ${title}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className={styles.overlay} aria-hidden="true">
        <div className={styles.content}>
          <div className={styles.title}>{title}</div>
          <div className={styles.date}>{date}</div>
        </div>
      </div>
    </div>
  );

  // 2. Se tiver link, envolve no Link com uma classe específica para garantir o bloco
  if (href) {
    return (
      <Link
        href={href}
        className={styles.linkWrapper}
        aria-label={`Ver detalhes do evento ${title}`}
      >
        {cardVisual}
      </Link>
    );
  }

  return cardVisual;
};
