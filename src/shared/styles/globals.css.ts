import { globalStyle } from "@vanilla-extract/css";
import { colors } from "./colors.css";

globalStyle("*", {
  color: colors.graffiti,
  fontFamily: "var(--font-inter)",
  lineHeight: 1.6,
  scrollBehavior: "smooth",
});

globalStyle("body", {
  margin: 0,
  padding: 0,
});

globalStyle("h1, h2, h3", {
  fontFamily: "var(--font-montserrat)",
});
