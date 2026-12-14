import clsx from "clsx";
import { txtVariants } from "./color-variants.css";
import { title, titleContainer, underline } from "./styles.css";
import type { SectionTextProps } from "./types";

export const SectionTitle = ({
  text,
  txtColor = "green",
}: SectionTextProps) => {
  return (
    <span className={titleContainer}>
      <h2 className={clsx(title, txtVariants[txtColor])}>{text}</h2>
      {txtColor == "green" && <div className={underline} />}
    </span>
  );
};
