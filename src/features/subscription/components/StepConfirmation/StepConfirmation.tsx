"use client";

import { colors } from "@/src/shared/styles/colors.css";
import { linkButtonGreen } from "@/src/shared/styles/components/link-button.css";
import { Button } from "@radix-ui/themes";
import { CircleCheckBig, Hourglass } from "lucide-react";
import * as styles from "./step-confirmation.css";

interface Props {
  dados: { nome: string; evento: string; valor: string };
  onBackToSite: () => void;
}

export function StepConfirmation({ dados, onBackToSite }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.icon}>
          <CircleCheckBig color={colors.accentGreen} size={50} />
        </div>

        <h1 className={styles.title}>Inscrição enviada!</h1>
        <p className={styles.sub}>
          Recebemos seus dados e o comprovante. Agora é só aguardar a
          confirmação da família Pedron.
        </p>
      </div>

      <table className={styles.table}>
        <tbody>
          <tr>
            <th className={styles.th}>Evento</th>
            <td className={styles.td}>{dados.evento}</td>
          </tr>
          <tr>
            <th className={styles.th}>Inscrito</th>
            <td className={styles.td}>{dados.nome}</td>
          </tr>
          <tr>
            <th className={styles.th}>Valor</th>
            <td className={styles.td}>{dados.valor}</td>
          </tr>
          <tr>
            <th className={styles.th}>Status</th>
            <td className={styles.td}>
              <span className={styles.statusPill}>
                <Hourglass color={colors.blue} /> Aguardando confirmação
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <div className={styles.infoBox}>
        <strong>O que acontece agora?</strong>A família Pedron vai conferir o
        comprovante e, assim que confirmar, você receberá uma mensagem no
        WhatsApp com a confirmação da sua vaga. Normalmente em até 24h.
      </div>

      <Button
        size="4"
        className={linkButtonGreen}
        style={{ width: "100%" }}
        onClick={onBackToSite}
      >
        Voltar para o site
      </Button>
    </div>
  );
}
