import clsx from "clsx";
import { bgVariants } from "./color-variants.css";
import { container, wrapper } from "./styles.css";

interface SectionRootProps {
  id: string;
  children: React.ReactNode;
  backgroundColor?: "linen" | "white" | "green";
}

export const SectionRoot = ({
  id,
  children,
  backgroundColor = "white",
}: SectionRootProps) => {
  return (
    <section id={id} className={clsx(wrapper, bgVariants[backgroundColor])}>
      <div className={container}>{children}</div>
    </section>
  );
};
