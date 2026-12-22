import { globalStyle, style } from "@vanilla-extract/css";
import { mediaQueries } from "../breakpoints";
import { colors } from "../colors.css";
import { typography } from "../typography";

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

export const row = style({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 16,
  "@media": {
    [mediaQueries.smartphone]: {
      gridTemplateColumns: "1fr",
    },
  },
});

export const error = style({
  color: colors.red,
  fontSize: ".8rem",
});

/* ===== Inputs ===== */

export const input = style({
  width: "100%",
  padding: "12px 14px",
  border: `1.5px solid ${colors.quillGrey}`,
  borderRadius: 10,
  fontFamily: typography.body,
  fontSize: ".95rem",
  color: colors.graffiti,
  background: "#fff",
  transition: "border-color .2s",
});

export const inputError = style({
  borderColor: colors.red,
});

export const inputWrapper = style({
  width: "100%",
});

globalStyle(`${field} .rt-TextFieldRoot`, {
  width: "100%",
  height: 48,
  border: `1.5px solid ${colors.quillGrey}`,
  borderRadius: 10,
  backgroundColor: "#fff",
  boxShadow: "none",
});

globalStyle(`${field} .rt-TextFieldInput`, {
  width: "100%",
  height: "100%",

  fontFamily: typography.body,
  fontSize: ".95rem",
  color: "#2b2b2b",
});

globalStyle(`${field} .rt-TextFieldRoot:focus-within`, {
  borderColor: colors.terracota,
});

globalStyle(`${input}:focus`, {
  outline: "none",
  borderColor: colors.terracota,
});

export const uploadBox = style({
  border: `2px dashed ${colors.quillGrey}`,
  borderRadius: 10,
  padding: 24,
  textAlign: "center",
  color: colors.smokeyGrey,
  fontSize: ".9rem",
  cursor: "pointer",
  transition: "border-color .2s, background .2s",
  selectors: {
    "&:hover": {
      borderColor: colors.terracota,
      background: "#fdf8f4",
    },
  },
});

/* ===== Selects ===== */

export const selectTrigger = style({
  width: "100%",
  height: 48,
  padding: "0 14px",
  border: `1.5px solid ${colors.quillGrey}`,
  borderRadius: 10,
  fontFamily: typography.body,
  fontSize: ".95rem",
  color: colors.graffiti,
  background: "#fff",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  transition: "border-color .2s",
  selectors: {
    "&:focus": {
      outline: "none",
      borderColor: colors.terracota,
    },
    "&:focus-visible": {
      outline: "none",
      borderColor: colors.terracota,
    },
  },
});

globalStyle(`${selectTrigger} > span`, {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  flex: 1,
  textAlign: "left",
});

globalStyle(`${selectTrigger} svg`, {
  flexShrink: 0,
  color: colors.smokeyGrey,
});

// checkbox
export const checkboxField = style({
  display: "flex",
  alignItems: "flex-start",
  gap: 10,
  marginBottom: 20,
});

export const checkbox = style({
  width: 18,
  height: 18,
  marginTop: 2,
  accentColor: colors.terracota,
  cursor: "pointer",
  flexShrink: 0,
});

export const checkboxLabel = style({
  fontFamily: typography.body,
  fontSize: ".82rem",
  color: colors.smokeyGrey,
  lineHeight: 1.5,
  cursor: "pointer",
});
