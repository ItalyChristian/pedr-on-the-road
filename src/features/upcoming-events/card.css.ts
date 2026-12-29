import { colors } from "@/src/shared/styles/colors.css";
import { linkButton } from "@/src/shared/styles/components/link-button.css";
import { flexColumn } from "@/src/shared/styles/grid-system.css";
import { typography } from "@/src/shared/styles/typography";
import { style, styleVariants } from "@vanilla-extract/css";

export const card = style([
  flexColumn,
  {
    backgroundColor: "white",
    borderRadius: "14px",
    overflow: "hidden",
    // boxShadow: "0 4px 18px rgba(0, 0, 0, 0.08)",
    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",

    ":hover": {
      transform: "translateY(-6px)",
      boxShadow: "0 10px 28px rgba(0, 0, 0, 0.14)",
    },
  },
]);

export const imageWrapper = style({
  height: "170px",
  position: "relative",
  backgroundColor: "#ccc",
  overflow: "hidden",
});

export const dataBadge = style({
  padding: "8px 14px",
  position: "absolute",
  top: "14px",
  left: "14px",

  fontFamily: typography.title,
  fontWeight: 700,
  textAlign: "center",
  lineHeight: 1.1,

  borderRadius: "10px",
  backgroundColor: colors.terracota,
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
});

export const dataBadgeDay = style({
  color: "white",
  fontSize: "1.2rem",
});

export const dataBadgeMonth = style({
  color: "white",
  fontSize: "0.65rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
});

// ===== CONTEÚDO =====
export const content = style([
  flexColumn,
  {
    flex: 1,
    padding: "22px",
  },
]);

export const title = style({
  color: colors.darkSky,
  fontFamily: typography.title,
  fontWeight: 700,
  fontSize: "1.15rem",

  marginBottom: "6px",
});

export const location = style({
  color: colors.terracota,
  fontFamily: typography.body,
  fontSize: "0.82rem",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.05em",

  marginBottom: "10px",
});

export const description = style({
  flex: 1,

  color: colors.smokeyGrey,
  fontFamily: typography.body,
  fontSize: "0.9rem",

  marginBottom: "18px",
});

export const inscriptionButton = style([
  linkButton,
  {
    gap: "8px",
    padding: "12px 20px",

    backgroundColor: colors.darkSky,

    ":hover": {
      backgroundColor: colors.sky,
      transform: "translateY(-1px)",
    },
  },
]);

export const vacancies = style({
  display: "flex",
  alignItems: "center",
  gap: "6px",

  color: colors.smokeyGrey,
  fontFamily: typography.body,
  fontSize: "0.75rem",

  marginTop: "10px",
});

export const vacanciesDot = style({
  width: "8px",
  height: "8px",
  display: "inline-block",

  borderRadius: "50%",
});

export const vacanciesDotStatus = styleVariants({
  open: {
    backgroundColor: colors.accentGreen,
  },
  closed: {
    backgroundColor: colors.terracota,
  },
});
