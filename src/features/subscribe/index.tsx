import { Section } from "@/src/shared/components/Section";
import {
  linkButtonOutlined,
  linkButtonTerracota,
} from "@/src/shared/styles/components/link-button.css";
import { flexCenter } from "@/src/shared/styles/grid-system.css";
import Link from "next/link";

export const Subscribe = () => {
  return (
    <Section.Root id="subscribe" backgroundColor="green">
      <Section.Title text="Quer garantir sua vaga?" txtColor="white" />
      <p
        style={{
          maxWidth: "560px",
          color: "white",
          opacity: 0.9,
          textAlign: "center",
          marginBottom: "1rem",
        }}
      >
        Preencha o formulário de inscrição ou fale diretamente com a família
        Pedron pelo WhatsApp. Respondemos em até 24h.
      </p>

      <div className={flexCenter} style={{ gap: "1rem" }}>
        <Link href="#inscricao" className={linkButtonTerracota}>
          Inscrever-se agora
        </Link>

        <a
          className={linkButtonOutlined}
          href="https://wa.me/55..."
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar no WhatsApp
        </a>
      </div>
    </Section.Root>
  );
};
