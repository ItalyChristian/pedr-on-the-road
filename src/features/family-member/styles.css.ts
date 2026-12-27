import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { flexColumn } from "@/src/shared/styles/grid-system.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const contentWrapper = style({
  display: "flex",
  gap: "2rem",

  "@media": {
    [mediaQueries.smartphone]: {
      flexDirection: "column",
      alignItems: "center",
      gap: "1rem",
    },

    "(min-width: 769px) and (max-width: 1024px)": {
      maxWidth: "750x",
      alignItems: "center",
      gap: "1rem",
    },
  },
});

export const subheading = style({
  color: colors.darkSky,
  fontWeight: 800,
  fontSize: "1.9rem",

  "@media": {
    [mediaQueries.smartphone]: {
      maxWidth: "100%",
      textAlign: "center",
    },
  },
});

export const imageContainer = style({
  width: "75%",
  height: "35rem",

  position: "relative",
  overflow: "hidden",
  boxShadow: "0 8px 30px rgba(0,0,0,.15)",
  borderRadius: "1rem",
  aspectRatio: "4/3",

  "@media": {
    [mediaQueries.smartphone]: {
      width: "100%",
      height: "auto",
      aspectRatio: "4/3",
    },
  },
});

export const business = style({
  paddingTop: "1rem",
  color: colors.terracota,
  fontSize: "1rem",
  fontWeight: 600,
});

export const descriptionContainer = style([
  flexColumn,
  {
    gap: "1rem",
    paddingTop: "1rem",

    "@media": {
      [mediaQueries.tablet]: {
        gap: "0.5rem",
        paddingTop: 0,
      },
    },
  },
]);

export const brands = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "14px",

  margin: "20px 0",

  "@media": {
    [mediaQueries.tablet]: {
      flexWrap: "unset",
    },
  },
});

export const brandTag = style({
  padding: "8px 18px",

  color: colors.darkSky,
  fontSize: " .85rem",
  fontWeight: 600,
  fontFamily: typography.title,

  border: "1px solid #e0d8c8",
  borderRadius: "50px",
  backgroundColor: colors.linen,
});

export const cardCta = style({
  padding: "22px",

  borderLeft: `5px solid ${colors.terracota}`,
  borderRadius: "10px",
  backgroundColor: colors.linen,

  "@media": {
    "(min-width: 769px) and (max-width: 1024px)": {
      maxWidth: "80%",
    },
  },
});

export const cardCtaTitle = style({
  color: colors.darkSky,
  fontFamily: typography.title,
  fontWeight: 800,
  marginBottom: "8px",
});

export const cardCtaText = style({
  color: colors.graffiti,
  fontSize: ".92rem",
  marginBottom: "1rem",
  textAlign: "justify",
});

export const descriptionTxt = style({
  textAlign: "justify",

  "@media": {
    "(min-width: 769px) and (max-width: 1024px)": {
      maxWidth: "85%",
    },
  },
});

export const image = style({
  objectFit: "cover",

  "@media": {
    [mediaQueries.tablet]: {
      objectPosition: "top",
    },
  },
});

export const icon = style({
  color: "white",
  fill: "white",
});

export const contactButton = style({
  gap: "0.3rem",

  "@media": {
    [mediaQueries.tablet]: {
      width: "100%",
    },
  },
});
