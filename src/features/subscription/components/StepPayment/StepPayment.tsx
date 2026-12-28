"use client";

import { colors } from "@/src/shared/styles/colors.css";
import * as formStyles from "@/src/shared/styles/components/form.css";
import {
  buttonsContainer,
  linkButtonOutlinedSky,
  linkButtonTerracota,
} from "@/src/shared/styles/components/link-button.css";
import { Button, Flex, TextField, Tooltip } from "@radix-ui/themes";
import clsx from "clsx";
import { ImageUp } from "lucide-react";
import { useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { createPixQrSvg } from "../../constants";
import { AlertBox } from "./AlertBox";
import * as styles from "./step-payment.css";

interface Props {
  onNext: () => void;
  onBack: () => void;
  amount: number;
  isSubmitting?: boolean;
}

export function StepPayment({ onNext, onBack, amount, isSubmitting }: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const [isUploading, setIsUploading] = useState(false);
  const { payload, svg } = useMemo(() => createPixQrSvg(amount), [amount]);

  const [copied, setCopied] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTooltipOpen(true);
      setTimeout(() => {
        setCopied(false);
        setTooltipOpen(false);
      }, 2000);
    } catch {
      // falha silenciosa
    }
  };

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Pagamento via PIX</h1>
      <p className={styles.sub}>
        Escaneie o QR Code abaixo ou use o Pix Copia e Cola para pagar.
      </p>

      <AlertBox />

      <div className={styles.qrWrapper}>
        <div dangerouslySetInnerHTML={{ __html: svg }} />
        <p className={styles.qrHint}>Escaneie com o app do seu banco</p>
      </div>

      <div className={styles.pixBox}>
        <strong>Pix Copia e Cola</strong>
        <code className={styles.pixCode}>{payload}</code>
        <Tooltip
          content={copied ? "Código copiado!" : "Copiar código"}
          open={tooltipOpen}
          onOpenChange={setTooltipOpen}
        >
          <Button
            style={{
              background: colors.darkSky,
              color: "white",
              cursor: "pointer",
            }}
            size="2"
            onClick={handleCopy}
            aria-live="polite"
          >
            {copied ? "Copiado!" : "Copiar código"}
          </Button>
        </Tooltip>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        <Flex direction="column" gap="4">
          <div className={formStyles.field}>
            <label className={formStyles.label}>Envie o comprovante *</label>
            <Controller
              name="receipt"
              control={control}
              render={({ field }) => (
                <label
                  className={clsx(
                    styles.uploadBox,
                    isUploading && styles.uploadBoxLoading,
                  )}
                >
                  {isUploading ? (
                    <div className={styles.uploadContent}>
                      <span className={styles.spinnerDark} />
                      <span className={styles.uploadText}>
                        Processando comprovante…
                      </span>
                    </div>
                  ) : (
                    <div className={styles.uploadContent}>
                      <ImageUp className={styles.inputIcon} />
                      <p className={styles.uploadText}>
                        {field.value?.name ??
                          "Clique para enviar a imagem do comprovante (JPG ou PNG)"}
                      </p>
                    </div>
                  )}
                  <input
                    className={styles.uploadInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setIsUploading(true);
                        setTimeout(() => {
                          field.onChange(file);
                          setIsUploading(false);
                        }, 1200);
                      } else {
                        field.onChange(undefined);
                      }
                    }}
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
                  maxLength={100}
                />
              )}
            />
          </div>

          <div className={formStyles.checkboxField}>
            <Controller
              name="pixResponsibility"
              control={control}
              render={({ field }) => (
                <>
                  <input
                    type="checkbox"
                    id="pixResponsibility"
                    className={formStyles.checkbox}
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                  <label
                    htmlFor="pixResponsibility"
                    className={formStyles.checkboxLabel}
                  >
                    Confirmo que conferi os dados do beneficiário no app do meu
                    banco antes de pagar e que sou responsável pelas informações
                    do comprovante enviado.
                  </label>
                </>
              )}
            />
          </div>
          {errors.pixResponsibility && (
            <span className={formStyles.error}>
              {errors.pixResponsibility.message as string}
            </span>
          )}

          <div className={buttonsContainer}>
            <Button
              type="button"
              size="4"
              onClick={onBack}
              className={clsx(linkButtonOutlinedSky, styles.backButton)}
            >
              Voltar
            </Button>
            <Button
              type="submit"
              className={clsx(linkButtonTerracota, styles.mainButton)}
              size="4"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Enviar comprovante e finalizar"}
            </Button>
          </div>
        </Flex>
      </form>
    </div>
  );
}
