import { title, titleContainer, underline } from "./styles.css";

interface SectionTitleProps {
  text: string;
}

export const SectionTitle = ({ text }: SectionTitleProps) => {
  return (
    <span className={titleContainer}>
      <h2 className={title}>{text}</h2>
      <div className={underline} />
    </span>
  );
};
