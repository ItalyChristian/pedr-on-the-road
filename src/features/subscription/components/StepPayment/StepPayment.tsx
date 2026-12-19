"use client";

import { colors } from "@/src/shared/styles/colors.css";
import * as formStyles from "@/src/shared/styles/components/form.css";
import { generate, qrSvg } from "@m4rquin/pix-brcode";
import { Button, Flex, TextField } from "@radix-ui/themes";
import { useMemo } from "react";
import { Controller } from "react-hook-form";
import { IoWarningOutline } from "react-icons/io5";
import { PIX_CITY, PIX_KEY, PIX_NAME } from "../../constants";
import * as styles from "./step-payment.css";
import type { usePaymentForm } from "./usePaymentForm";

interface Props {
  form: ReturnType<typeof usePaymentForm>;
  onNext: () => void;
  onBack: () => void;
  amount: number;
}

export function StepPayment({ form, onNext, onBack, amount }: Props) {
  const {
    control,
    formState: { errors },
  } = form;

  // 1) Gera o payload e o SVG uma vez por valor (useMemo)
  const { payload, svg } = useMemo(() => {
    const payload = generate({
      key: PIX_KEY,
      name: PIX_NAME,
      city: PIX_CITY,
      amount,
      txid: `PEDRON${Date.now()}`,
    });
    const svg = qrSvg(payload, { size: 240, ecc: "M" });
    return { payload, svg };
  }, [amount]);

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Pagamento via PIX</h1>
      <p className={styles.sub}>
        Escaneie o QR Code abaixo ou use o Pix Copia e Cola para pagar.
      </p>

      {/* 2) QR Code: o SVG gerado entra aqui */}
      <div className={styles.qrWrapper}>
        <div
          className={styles.qrCode}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <p className={styles.qrHint}>Escaneie com o app do seu banco</p>
      </div>

      {/* 3) Pix Copia e Cola: o payload entra aqui */}
      <div className={styles.pixBox}>
        <strong>Pix Copia e Cola</strong>
        <code className={styles.pixCode}>{payload}</code>
        <Button
          variant="soft"
          size="2"
          onClick={() => navigator.clipboard.writeText(payload)}
        >
          Copiar código
        </Button>
      </div>

      <div className={styles.alertBox}>
        <strong>
          <IoWarningOutline /> Antes de pagar, confira:
        </strong>
        <p>
          No app do seu banco, verifique se o nome do beneficiário é{" "}
          <strong>Pedron the Road</strong>. Se não for, não confirme o
          pagamento.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onNext)}>
        <Flex direction="column" gap="4">
          <div className={formStyles.field}>
            <label className={formStyles.label}>Envie o comprovante *</label>
            <Controller
              name="receipt"
              control={control}
              render={({ field }) => (
                <label className={styles.uploadBox}>
                  📤 Clique para enviar a imagem do comprovante (JPG ou PNG)
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => field.onChange(e.target.files?.[0])}
                  />
                </label>
              )}
            />
            {errors.receipt && (
              <span className={formStyles.error}>
                {errors.receipt.message as string}
              </span>
            )}
          </div>

          <div className={formStyles.field}>
            <label className={formStyles.label}>Observação (opcional)</label>
            <Controller
              name="observation"
              control={control}
              render={({ field }) => (
                <TextField.Root
                  {...field}
                  placeholder="Ex.: pagamento em nome de João"
                  size="3"
                  radius="large"
                />
              )}
            />
          </div>

          <Flex gap="3">
            <Button
              type="button"
              variant="soft"
              size="4"
              radius="full"
              onClick={onBack}
              style={{ flex: 1 }}
            >
              ← Voltar
            </Button>
            <Button
              type="submit"
              size="4"
              radius="full"
              style={{ flex: 1, background: colors.terracota }}
            >
              Enviar comprovante e finalizar →
            </Button>
          </Flex>
        </Flex>
      </form>
    </div>
  );
}
