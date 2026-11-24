import { globalStyle } from "@vanilla-extract/css";
import { colors } from "./colors.css";

globalStyle("*", {
  color: colors.graffiti,
  fontFamily: "Inter",
  lineHeight: 1.6,
});

globalStyle("body", {
  margin: 0,
  padding: 0,
});

globalStyle("h1, h2, h3", {
  fontFamily: "Montserrat",
});
