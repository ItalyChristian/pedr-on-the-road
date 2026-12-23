import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { style } from "@vanilla-extract/css";

/* ===== DESKTOP: grid atual (mantido como era) ===== */

export const flexGrid = style({
  width: "100%",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "1rem",
  margin: "0 auto",

  "@media": {
    [mediaQueries.smartphone]: {
      display: "none", // esconde o grid no mobile
    },
  },
});

export const cardWrapper = style({
  flex: "1 1 20%",
  minWidth: "200px",

  "@media": {
    [mediaQueries.tablet]: {
      flex: "1 1 40%",
    },
    [mediaQueries.smartphone]: {
      flex: "1 1 40%",
    },
  },
});

/* ===== MOBILE: slider Embla ===== */

export const emblaViewport = style({
  overflow: "hidden",
  display: "none", // esconde no desktop
  width: "100%",

  "@media": {
    [mediaQueries.smartphone]: {
      display: "block",
    },
  },
});

export const emblaContainer = style({
  display: "flex",
  gap: "1rem",
  touchAction: "pan-y pinch-zoom",
});

export const emblaSlide = style({
  flex: "0 0 85%", // 85% da tela + prévia do próximo (efeito Instagram)
  minWidth: 0,
  position: "relative",
});

export const emblaControls = style({
  display: "none",
  justifyContent: "center",
  gap: "0.75rem",
  marginTop: "1rem",

  "@media": {
    [mediaQueries.smartphone]: {
      display: "flex",
    },
  },
});

export const emblaButton = style({
  width: 40,
  height: 40,
  borderRadius: "50%",
  border: "1.5px solid #dcd3c4",
  background: "#fff",
  color: "#124B60",
  fontSize: "1.2rem",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});
