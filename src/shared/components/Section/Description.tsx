import clsx from "clsx";
import { txtVariants } from "./color-variants.css";
import { description } from "./styles.css";
import type { SectionTextProps } from "./types";

export const SectionDescription = ({
  text,
  txtColor = "white",
}: SectionTextProps) => {
  return <p className={clsx(description, txtVariants[txtColor])}>{text}</p>;
};
