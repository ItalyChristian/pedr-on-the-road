"use client";

import { Section } from "@/src/shared/components/Section";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { GalleryImageCard } from "./Card";
import { galleryItems } from "./items";
import {
  cardWrapper,
  emblaButton,
  emblaContainer,
  emblaControls,
  emblaSlide,
  emblaViewport,
  flexGrid,
} from "./styles.css";

export const Gallery = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <Section.Root id="previous-events" backgroundColor="linen">
      <Section.Title text="Eventos que já realizamos" />

      {/* Desktop: grid */}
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

      {/* Mobile: slider Embla */}
      <div className={emblaViewport} ref={emblaRef}>
        <div className={emblaContainer}>
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={emblaSlide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${galleryItems.length}: ${item.title}`}
            >
              <GalleryImageCard
                title={item.title}
                date={item.date}
                imageUrl={item.imageUrl}
                href={item.href}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Controles do slider (mobile) */}
      <div className={emblaControls}>
        <button
          type="button"
          className={emblaButton}
          onClick={scrollPrev}
          aria-label="Foto anterior"
        >
          ←
        </button>
        <button
          type="button"
          className={emblaButton}
          onClick={scrollNext}
          aria-label="Próxima foto"
        >
          →
        </button>
      </div>
    </Section.Root>
  );
};
