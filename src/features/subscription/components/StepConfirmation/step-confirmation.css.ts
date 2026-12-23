import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const card = style({
  padding: 36,

  background: "white",
  borderRadius: 16,
  boxShadow: "0 6px 1.5rem rgba(0,0,0,.08)",
});

export const cardHeader = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  marginBottom: 24,
});

export const icon = style({
  fontSize: "3rem",
  marginBottom: 8,
  textAlign: "center",
});

export const title = style({
  color: colors.darkSky,
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.6rem",

  marginBottom: 6,
});

export const sub = style({
  color: colors.smokeyGrey,
  fontSize: ".95rem",
});

export const table = style({
  width: "100%",
  margin: "1.5rem 0",

  fontSize: ".9rem",
  borderCollapse: "collapse",
});

export const td = style({
  padding: "10px 12px",
  textAlign: "left",
  borderBottom: "1px solid #eee",
});

export const th = style({
  color: colors.smokeyGrey,
  fontFamily: typography.title,
  fontSize: ".75rem",
  textTransform: "uppercase",
  letterSpacing: ".08em",

  padding: "10px 12px",
  textAlign: "left",
  borderBottom: "1px solid #eee",
});

export const statusPill = style({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 1rem",

  color: colors.blue,
  fontFamily: typography.title,
  fontWeight: 700,
  fontSize: ".8rem",
  textTransform: "uppercase",
  letterSpacing: ".05em",

  background: colors.softSky,
  borderRadius: 50,
});

export const infoBox = style({
  padding: "1rem 18px",
  marginBottom: 20,

  color: "#444",
  fontSize: ".9rem",
  background: colors.softSky,
  borderLeft: `4px solid ${colors.sky}`,
  borderRadius: 8,
});
