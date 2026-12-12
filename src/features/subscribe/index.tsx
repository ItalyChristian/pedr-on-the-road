import { Button } from "@/src/shared/components/Button";
import { Section } from "@/src/shared/components/Section";
import Link from "next/link";

export const Subscribe = () => {
  return (
    <Section.Root id="subscribe">
      <Section.Title text="Quer garantir sua vaga?" />
      <p>Preencha o formulário de inscrição ou fale diretamente...</p>

      <div>
        <Button asChild>
          <Link href="#inscricao">Inscrever-se agora</Link>
        </Button>

        <Button asChild variant="outline">
          <a
            href="https://wa.me/55..."
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </a>
        </Button>
      </div>
    </Section.Root>
  );
};
