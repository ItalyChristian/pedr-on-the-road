import { Section } from "@/src/shared/components/Section";
import {
  buttonsContainer,
  linkButtonOutlinedWhite,
} from "@/src/shared/styles/components/link-button.css";

export const Subscribe = () => {
  return (
    <Section.Root id="subscribe" backgroundColor="green">
      <Section.Title
        text="Quer ficar por dentro das novidades?"
        txtColor="white"
      />
      <Section.Description text="Entre em um de nossos grupos no WhatsApp e receba as notícias em primeira mão." />

      <div className={buttonsContainer}>
        <a
          className={linkButtonOutlinedWhite}
          href="https://wa.me/55..."
          target="_blank"
          rel="noopener noreferrer"
        >
          Entrar no grupo
        </a>
      </div>
    </Section.Root>
  );
};
