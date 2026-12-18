import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const card = style({
  padding: 36,

  background: "white",
  borderRadius: 16,
  boxShadow: "0 6px 24px rgba(0,0,0,.08)",
});

export const title = style({
  color: colors.darkGreen,
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.6rem",

  marginBottom: 6,
});

export const sub = style({
  color: "#6b6b6b",
  fontSize: ".95rem",
  marginBottom: 28,
});

export const qrWrapper = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginBottom: 24,
});

export const qrCode = style({
  width: 240,
  height: 240,

  padding: 12,

  background: "white",
  border: "2px solid #e6ddcf",
  borderRadius: 12,
});

export const qrHint = style({
  color: "#6b6b6b",
  fontSize: ".85rem",

  marginTop: 8,
});

export const pixBox = style({
  display: "flex",
  flexDirection: "column",
  gap: 8,

  padding: "16px 18px",
  marginBottom: 20,

  color: "#444",
  fontSize: ".9rem",
  background: colors.linen,
  borderLeft: `4px solid ${colors.terracota}`,
  borderRadius: 8,
});

export const pixCode = style({
  padding: "8px 12px",

  color: colors.terracota,
  fontSize: ".8rem",
  fontWeight: 700,
  wordBreak: "break-all",

  background: "white",
  borderRadius: 6,
});

export const alertBox = style({
  padding: "14px 18px",
  marginBottom: 24,

  color: "#92400e",
  fontSize: ".88rem",
  background: "#fef3c7",
  borderLeft: "4px solid #d97706",
  borderRadius: 8,
});

export const field = style({
  display: "flex",
  flexDirection: "column",
  gap: 6,

  marginBottom: 20,
});

export const label = style({
  color: colors.darkGreen,
  fontFamily: typography.title,
  fontWeight: 600,
  fontSize: ".85rem",
});

export const uploadBox = style({
  padding: 24,

  color: "#6b6b6b",
  fontSize: ".9rem",
  textAlign: "center",

  border: "2px dashed #dcd3c4",
  borderRadius: 10,
  cursor: "pointer",
  transition: "border-color .2s, background .2s",
  selectors: {
    "&:hover": {
      borderColor: colors.terracota,
      background: "#fdf8f4",
    },
  },
});

export const error = style({
  color: "#dc2626",
  fontSize: ".8rem",
});
