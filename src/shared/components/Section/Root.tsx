import { wrapper } from "./styles.css";

interface SectionRootProps {
  id: string;
  children: React.ReactNode;
}

export const SectionRoot = ({ id, children }: SectionRootProps) => {
  return (
    <section id={id} className={wrapper}>
      <div>{children}</div>
    </section>
  );
};
