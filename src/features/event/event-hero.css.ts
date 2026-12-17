import { style } from "@vanilla-extract/css";

export const heroEditorial = style({
  backgroundColor: "#f4efe6",
  borderBottom: "1px solid #e6ddcf",
  padding: "120px 24px 50px",
});

export const heroGrid = style({
  maxWidth: 1100,

  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 48,
  alignItems: "center",
  margin: "0 auto",

  "@media": {
    "(max-width: 900px)": {
      gridTemplateColumns: "1fr",
      gap: 32,
    },
  },
});

export const heroContent = style({
  paddingBottom: 60,

  "@media": {
    "(max-width: 900px)": {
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
  background: "#c1663f",

  borderRadius: 50,
});

export const titulo = style({
  color: "#2a3f35",
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 900,
  fontSize: "2.8rem",
  lineHeight: 1.1,
  textTransform: "uppercase",

  marginBottom: 16,

  "@media": {
    "(max-width: 900px)": {
      fontSize: "2rem",
    },
  },
});

export const descricao = style({
  color: "#555",
  fontSize: "1.1rem",

  marginBottom: 32,
});

export const eventMeta = style({
  display: "flex",
  flexDirection: "column",
  gap: 16,

  marginBottom: 40,
  "@media": {
    "(max-width: 900px)": {
      alignItems: "center",
    },
  },
});

export const metaItem = style({
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontSize: ".95rem",
});

export const metaIcon = style({
  width: 40,
  height: 40,

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  backgroundColor: "#fff",
  borderRadius: "50%",
  color: "#c1663f",
  flexShrink: 0,
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
});

export const metaTextStrong = style({
  display: "block",

  color: "#2a3f35",
  fontFamily: "'Montserrat', sans-serif",
  fontSize: ".9rem",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
});

export const metaTextSpan = style({
  color: "#6b6b6b",
});

export const heroCta = style({
  display: "flex",
  gap: 16,
  flexWrap: "wrap",
  "@media": {
    "(max-width: 900px)": {
      justifyContent: "center",
    },
  },
});

export const btn = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "14px 28px",

  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 600,
  fontSize: ".95rem",
  textDecoration: "none",

  border: "none",
  borderRadius: 50,
  transition: "transform .2s, background-color .2s",
  cursor: "pointer",
});

export const btnWhatsapp = style([
  btn,
  {
    background: "#25D366",
    color: "#fff",
    boxShadow: "0 4px 14px rgba(37, 211, 102, 0.3)",
    selectors: {
      "&:hover": {
        background: "#1EBE5D",
        transform: "translateY(-2px)",
      },
    },
  },
]);

export const btnOutline = style([
  btn,
  {
    background: "transparent",
    color: "#2a3f35",
    border: "2px solid #2a3f35",
    selectors: {
      "&:hover": {
        background: "#2a3f35",
        color: "#fff",
        transform: "translateY(-2px)",
      },
    },
  },
]);

export const heroImageWrapper = style({
  height: "100%",
  minHeight: 400,

  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  border: "8px solid #fff",
  borderRadius: "24px 24px 0 0",
  borderBottom: "none",
  "@media": {
    "(max-width: 900px)": {
      minHeight: 300,
      borderRadius: 24,
      borderBottom: "8px solid #fff",
      marginBottom: 24,
    },
  },
});
