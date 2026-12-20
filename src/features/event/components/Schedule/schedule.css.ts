import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { style } from "@vanilla-extract/css";

export const sectionSchedule = style({
  padding: "50px 24px",
  background: "#fff",
});

export const container = style({
  maxWidth: 900,
  margin: "0 auto",
});

export const sectionTitle = style({
  textAlign: "center",
  marginBottom: 56,
});

export const eyebrow = style({
  color: colors.terracota,
  fontFamily: "'Montserrat', sans-serif",
  fontSize: ".75rem",
  fontWeight: 700,
  letterSpacing: ".18em",
  textTransform: "uppercase",

  marginBottom: 2,
});

export const title = style({
  color: colors.darkGreen,
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 800,
  fontSize: "2.2rem",
});

export const underline = style({
  width: 70,
  height: 4,

  background: colors.terracota,
  margin: "5px auto 0",
  borderRadius: 2,
});

export const timeline = style({
  maxWidth: 800,
  margin: "0 auto",
  position: "relative",
  selectors: {
    "&::before": {
      content: "''",
      position: "absolute",
      left: 120,
      top: 0,
      bottom: 0,
      width: 2,
      background: "#e6ddcf",
    },
  },
  "@media": {
    [mediaQueries.tablet]: {
      selectors: {
        "&::before": {
          left: 16,
        },
      },
    },
  },
});

export const daySchedule = style({
  position: "relative",
  marginBottom: 48,
});

export const dayHeader = style({
  display: "flex",
  alignItems: "center",
  gap: 24,
  marginBottom: 24,
  "@media": {
    [mediaQueries.tablet]: {
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 12,
    },
  },
});

export const dayDate = style({
  width: 90,
  textAlign: "right",
  flexShrink: 0,
  "@media": {
    [mediaQueries.tablet]: {
      textAlign: "left",
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      paddingLeft: 40,
    },
  },
});

export const dayNumber = style({
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 800,
  fontSize: "1.8rem",
  color: colors.darkGreen,
  lineHeight: 1,
});

export const dayWeek = style({
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  fontSize: ".75rem",
  textTransform: "uppercase",
  letterSpacing: ".1em",
  color: colors.terracota,
});

export const dayMarker = style({
  width: 16,
  height: 16,
  flexShrink: 0,
  position: "relative",

  border: "4px solid #fff",
  borderRadius: "50%",
  background: colors.terracota,

  zIndex: 1,

  "@media": {
    [mediaQueries.tablet]: {
      position: "absolute",
      left: 9,
      top: 8,
    },
  },
});

export const dayTitle = style({
  color: colors.darkGreen,
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  fontSize: "1.2rem",

  "@media": {
    [mediaQueries.tablet]: {
      paddingLeft: 40,
    },
  },
});

export const activitiesList = style({
  listStyle: "none",
  paddingLeft: 144,

  "@media": {
    [mediaQueries.tablet]: {
      paddingLeft: 40,
      marginTop: 16,
    },
  },
});

export const atividade = style({
  display: "flex",
  gap: 16,
  marginBottom: 14,
  fontSize: ".95rem",
  "@media": {
    [mediaQueries.tablet]: {
      flexDirection: "column",
      gap: 4,
    },
  },
});

export const activityHour = style({
  width: 50,
  flexShrink: 0,

  color: colors.terracota,
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
});

export const activityDescription = style({
  color: colors.graffiti,
});

export const avisoAtividade = style({
  marginTop: 16,
  padding: 16,

  fontSize: ".9rem",
  color: colors.darkGreen,
  background: "rgba(193, 102, 63, 0.08)",
  borderLeft: `4px solid  ${colors.smokeyGrey}`,
  borderRadius: 4,
});

export const avisoSimples = style({
  padding: 0,
  marginTop: 8,
  paddingLeft: "0.2rem",

  color: colors.smokeyGrey,
  background: "transparent",
  borderLeftColor: colors.smokeyGrey,
});
