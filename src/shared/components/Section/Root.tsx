import clsx from "clsx";
import { bgVariants, wrapper } from "./styles.css";

interface SectionRootProps {
  id: string;
  children: React.ReactNode;
  backgroundColor?: "linen" | "white";
}

export const SectionRoot = ({
  id,
  children,
  backgroundColor = "white",
}: SectionRootProps) => {
  return (
    <section id={id} className={clsx(wrapper, bgVariants[backgroundColor])}>
      <div>{children}</div>
    </section>
  );
};
