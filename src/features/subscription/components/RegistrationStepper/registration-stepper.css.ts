import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const steps = style({
  display: "flex",
  justifyContent: "center",
  gap: 8,
  marginTop: "5rem",
  marginBottom: "2.5rem",
});

export const step = style({
  display: "flex",
  alignItems: "center",
  gap: 8,

  color: colors.smokeyGrey,
  fontSize: ".85rem",
  fontWeight: 600,
});

export const stepAtivo = style({
  color: colors.darkGreen,
});

export const stepFeito = style({
  color: colors.green,
});

export const stepNum = style({
  width: 28,
  height: 28,

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  color: "#fff",
  fontFamily: typography.title,
  fontWeight: 700,
  fontSize: ".8rem",
  borderRadius: "50%",
  background: colors.quillGrey,

  selectors: {
    [`${stepAtivo} &`]: {
      background: colors.terracota,
    },
    [`${stepFeito} &`]: {
      background: colors.green,
    },
  },
});

export const stepLabel = style({
  color: colors.smokeyGrey,

  "@media": {
    [mediaQueries.smartphone]: {
      display: "none",
    },
  },
});

export const stepLine = style({
  width: 40,
  height: 2,
  alignSelf: "center",
  background: colors.quillGrey,
});
