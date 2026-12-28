import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { keyframes, style } from "@vanilla-extract/css";

export const card = style({
  padding: 36,

  background: "white",
  borderRadius: 16,
  boxShadow: "0 6px 24px rgba(0,0,0,.08)",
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
  marginBottom: 28,
});

export const qrWrapper = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",

  marginBottom: "1rem",
});

export const qrHint = style({
  color: colors.smokeyGrey,
  fontSize: ".85rem",
});

export const pixBox = style({
  display: "flex",
  flexDirection: "column",
  gap: 6,

  padding: "16px 18px",
  marginBottom: 20,

  color: colors.graffiti,
  fontSize: ".9rem",
  background: colors.softSky,
  borderLeft: `4px solid ${colors.darkSky}`,
  borderRadius: 8,
});

export const pixCode = style({
  padding: "8px 12px",

  color: colors.darkSky,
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

export const uploadBox = style({
  position: "relative",
  padding: 24,

  color: colors.smokeyGrey,
  fontSize: ".9rem",
  textAlign: "center",

  border: `2px dashed ${colors.quillGrey}`,
  borderRadius: 10,
  cursor: "pointer",
  transition: "border-color .2s, background .2s",
  selectors: {
    "&:hover": {
      borderColor: colors.sky,
      background: colors.softSky,
    },
  },
  "@media": {
    [mediaQueries.smartphone]: {
      padding: "18px 12px",
    },
  },
});

export const uploadContent = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",
  width: "100%",
  minWidth: 0,
});

export const uploadText = style({
  minWidth: 0,
  margin: 0,
  overflowWrap: "anywhere",
  textAlign: "center",
});

export const uploadInput = style({
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  border: 0,
});

export const mainButton = style({
  "@media": {
    [mediaQueries.tablet]: {
      order: 1,
    },
  },
});

export const backButton = style({
  "@media": {
    [mediaQueries.tablet]: {
      order: 2,
    },
  },
});

const spin = keyframes({
  "0%": { transform: "rotate(0deg)" },
  "100%": { transform: "rotate(360deg)" },
});

export const spinner = style({
  width: 18,
  height: 18,
  border: "2px solid rgba(255,255,255,0.4)",
  borderTopColor: "#fff",
  borderRadius: "50%",
  animation: `${spin} 0.7s linear infinite`,
  display: "inline-block",
  flexShrink: 0,
});

export const spinnerDark = style([
  spinner,
  {
    border: "2px solid rgba(154,52,18,0.25)",
    borderTopColor: colors.terracota,
  },
]);

export const uploadBoxLoading = style({
  opacity: 0.7,
  cursor: "wait",
  pointerEvents: "none",
});

export const inputIcon = style({
  "@media": {
    [mediaQueries.smartphone]: {
      display: "none",
    },
  },
});
