import { style } from "@vanilla-extract/css";

export const sectionProgramacao = style({
  padding: "50px 24px",
  background: "#fff",
});

export const container = style({
  maxWidth: 900,
  margin: "0 auto",
});

export const tituloSecao = style({
  textAlign: "center",
  marginBottom: 56,
});

export const eyebrow = style({
  color: "#c1663f",
  fontFamily: "'Montserrat', sans-serif",
  fontSize: ".75rem",
  fontWeight: 700,
  letterSpacing: ".18em",
  textTransform: "uppercase",

  marginBottom: 2,
});

export const titulo = style({
  color: "#2a3f35",
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 800,
  fontSize: "2.2rem",
});

export const linha = style({
  width: 70,
  height: 4,

  background: "#c1663f",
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
    "(max-width: 900px)": {
      selectors: {
        "&::before": {
          left: 16,
        },
      },
    },
  },
});

export const diaProgramacao = style({
  position: "relative",
  marginBottom: 48,
});

export const diaHeader = style({
  display: "flex",
  alignItems: "center",
  gap: 24,
  marginBottom: 24,
  "@media": {
    "(max-width: 900px)": {
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 12,
    },
  },
});

export const diaData = style({
  width: 90,
  textAlign: "right",
  flexShrink: 0,
  "@media": {
    "(max-width: 900px)": {
      textAlign: "left",
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      paddingLeft: 40,
    },
  },
});

export const diaNumero = style({
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 800,
  fontSize: "1.8rem",
  color: "#2a3f35",
  lineHeight: 1,
});

export const diaSemana = style({
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  fontSize: ".75rem",
  textTransform: "uppercase",
  letterSpacing: ".1em",
  color: "#c1663f",
});

export const diaMarcador = style({
  width: 16,
  height: 16,
  borderRadius: "50%",
  background: "#c1663f",
  border: "4px solid #fff",
  flexShrink: 0,
  zIndex: 1,
  position: "relative",
  "@media": {
    "(max-width: 900px)": {
      position: "absolute",
      left: 9,
      top: 8,
    },
  },
});

export const diaTitulo = style({
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  fontSize: "1.2rem",
  color: "#2a3f35",
  "@media": {
    "(max-width: 900px)": {
      paddingLeft: 40,
    },
  },
});

export const atividadesLista = style({
  listStyle: "none",
  paddingLeft: 144,
  "@media": {
    "(max-width: 900px)": {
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
    "(max-width: 900px)": {
      flexDirection: "column",
      gap: 4,
    },
  },
});

export const atividadeHora = style({
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 700,
  color: "#c1663f",
  width: 50,
  flexShrink: 0,
});

export const atividadeDesc = style({
  color: "#444",
});

export const avisoAtividade = style({
  marginTop: 16,
  padding: 16,

  fontSize: ".9rem",
  color: "#2a3f35",
  background: "rgba(193, 102, 63, 0.08)",
  borderLeft: "4px solid #c1663f",
  borderRadius: 4,
});

export const avisoSimples = style({
  padding: 0,
  marginTop: 8,
  paddingLeft: "0.2rem",

  color: "#6b6b6b",
  background: "transparent",
  borderLeftColor: "#6b6b6b",
});
