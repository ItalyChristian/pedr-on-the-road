import { Section } from "@/src/shared/components/Section";
import { GalleryImageCard } from "./Card";
import { galleryItems } from "./items";
import { cardWrapper, flexGrid } from "./styles.css";

export const Gallery = () => {
  return (
    <Section.Root id="previous-events">
      <Section.Title text="Eventos que já realizamos" />

      <div className={flexGrid}>
        {galleryItems.map((item) => (
          <div key={item.id} className={cardWrapper}>
            <GalleryImageCard
              title={item.title}
              date={item.date}
              imageUrl={item.imageUrl}
              href={item.href}
            />
          </div>
        ))}
      </div>
    </Section.Root>
  );
};
