import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { linkButtonSky } from "@/src/shared/styles/components/link-button.css";
import { style } from "@vanilla-extract/css";

export const heroEditorial = style({
  backgroundColor: colors.linen,
  borderBottom: "1px solid #e6ddcf",
  padding: "7.5rem 1.5rem 50px",
});

export const heroGrid = style({
  maxWidth: 1100,

  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 48,
  alignItems: "center",
  margin: "0 auto",

  "@media": {
    [mediaQueries.tablet]: {
      gridTemplateColumns: "1fr",
      gap: 32,
    },
  },
});

export const heroContent = style({
  paddingBottom: 60,

  "@media": {
    [mediaQueries.tablet]: {
      paddingBottom: 0,
      textAlign: "center",
    },
  },
});

export const eventBadge = style({
  display: "inline-block",
  padding: "6px 1rem",
  marginBottom: 20,

  color: "#fff",
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  fontSize: ".8rem",
  letterSpacing: ".1em",
  textTransform: "uppercase",
  background: colors.terracota,

  borderRadius: 50,
});

export const titulo = style({
  color: colors.darkSky,
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 900,
  fontSize: "2.8rem",
  lineHeight: 1.1,
  textTransform: "uppercase",

  marginBottom: 16,

  "@media": {
    [mediaQueries.tablet]: {
      fontSize: "2rem",
    },
  },
});

export const descricao = style({
  color: "#555",
  fontSize: "1.1rem",

  marginBottom: 32,
});

export const heroCta = style({
  display: "flex",
  gap: 16,
  flexWrap: "wrap",

  "@media": {
    [mediaQueries.tablet]: {
      justifyContent: "center",
    },
  },
});

export const registrationClosedTooltip = style({
  display: "inline-flex",
  cursor: "not-allowed",
});

export const registrationClosedButton = style([
  linkButtonSky,
  {
    border: "none",
    backgroundColor: colors.terracota,
    cursor: "not-allowed",
    opacity: 0.7,
    pointerEvents: "none",

    ":hover": {
      backgroundColor: colors.terracota,
      transform: "none",
    },
  },
]);

export const heroImageWrapper = style({
  height: "100%",
  minHeight: 400,
  position: "relative",

  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",

  border: "8px solid #fff",
  borderRadius: 24,

  "@media": {
    [mediaQueries.tablet]: {
      minHeight: 300,
      marginBottom: 24,
    },
  },
});

export const heroImage = style({
  objectFit: "cover",
  objectPosition: "center",
});
