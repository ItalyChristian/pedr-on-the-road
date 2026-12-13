"use client";

import { useEffect, useState } from "react";

const sectionIds = ["hero", "upcoming-events", "subscribe", "about"];

export const useMobileSectionIconColor = () => {
  const [iconColor, setIconColor] = useState("white");

  useEffect(() => {
    let animationFrame: number | undefined;

    const updateIconColor = () => {
      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }

      animationFrame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.25;
        let activeSectionIndex = 0;

        sectionIds.forEach((sectionId, index) => {
          const section = document.getElementById(sectionId);

          if (section && section.getBoundingClientRect().top <= marker) {
            activeSectionIndex = index;
          }
        });

        setIconColor(activeSectionIndex % 2 === 0 ? "white" : "#c1663f");
      });
    };

    updateIconColor();
    window.addEventListener("scroll", updateIconColor, { passive: true });
    window.addEventListener("resize", updateIconColor);

    return () => {
      window.removeEventListener("scroll", updateIconColor);
      window.removeEventListener("resize", updateIconColor);

      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return iconColor;
};
