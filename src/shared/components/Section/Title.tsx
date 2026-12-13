import clsx from "clsx";
import { txtVariants } from "./color-variants.css";
import { title, titleContainer, underline } from "./styles.css";

interface SectionTitleProps {
  text: string;
  txtColor?: "white" | "green";
}

export const SectionTitle = ({
  text,
  txtColor = "green",
}: SectionTitleProps) => {
  return (
    <span className={titleContainer}>
      <h2 className={clsx(title, txtVariants[txtColor])}>{text}</h2>
      {txtColor == "green" && <div className={underline} />}
    </span>
  );
};
