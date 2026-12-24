"use client";

import type { EventDetails } from "@/src/features/event/types";
import * as formStyles from "@/src/shared/styles/components/form.css";
import {
  buttonsContainer,
  linkButtonTerracota,
} from "@/src/shared/styles/components/link-button.css";
import { Button, Flex, Select, TextField } from "@radix-ui/themes";
import clsx from "clsx";
import { Controller, useFormContext } from "react-hook-form";
import { IMaskInput } from "react-imask";
import { formatCurrency } from "../../formatCurrency";
import * as styles from "./step-data.css";

interface Props {
  onNext: () => void;
  eventTitle: string;
  subscriptionPrices: EventDetails["subscriptionPrices"];
}

export function StepData({ onNext, eventTitle, subscriptionPrices }: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Inscrição no Evento</h1>
      <p className={styles.sub}>Preencha seus dados para reservar sua vaga.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        <Flex direction="column" gap="4">
          <div className={formStyles.field}>
            <span className={formStyles.label}>Evento</span>
            <strong>{eventTitle}</strong>
          </div>

          <div className={formStyles.field}>
            <label className={formStyles.label}>Nome completo *</label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField.Root
                  {...field}
                  className={formStyles.input}
                  placeholder="Ex.: Helena Pedron"
                  maxLength={60}
                  aria-invalid={!!errors.name}
                />
              )}
            />
            {errors.name && (
              <span className={formStyles.error}>
                {errors.name.message as string}
              </span>
            )}
          </div>

          <div className={formStyles.row}>
            <div className={formStyles.field}>
              <label className={formStyles.label}>WhatsApp *</label>
              <Controller
                name="whatsapp"
                control={control}
                render={({ field }) => (
                  <IMaskInput
                    name={field.name}
                    value={field.value}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    mask="(00) 00000-0000"
                    type="tel"
                    className={clsx(
                      formStyles.input,
                      errors.whatsapp && formStyles.inputError,
                    )}
                    placeholder="(41) 99999-9999"
                    onAccept={(value) => field.onChange(value)}
                    aria-invalid={!!errors.whatsapp}
                  />
                )}
              />
              {errors.whatsapp && (
                <span className={formStyles.error}>
                  {errors.whatsapp.message as string}
                </span>
              )}
            </div>
            <div className={formStyles.field}>
              <label className={formStyles.label}>E-mail *</label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    {...field}
                    className={formStyles.input}
                    placeholder="helenalinda@email.com"
                    size="3"
                    radius="large"
                    maxLength={35}
                    aria-invalid={!!errors.email}
                  />
                )}
              />
              {errors.email && (
                <span className={formStyles.error}>
                  {errors.email.message as string}
                </span>
              )}
            </div>
          </div>

          <div className={formStyles.row}>
            <div className={formStyles.field}>
              <label className={formStyles.label}>
                Quantidade de pessoas *
              </label>
              <Controller
                name="peopleAmount"
                control={control}
                render={({ field }) => (
                  <Select.Root
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <Select.Trigger
                      className={formStyles.selectTrigger}
                      placeholder="Selecione"
                      id="peopleAmount"
                      aria-label="Quantidade de pessoas"
                      aria-describedby={
                        errors.peopleAmount ? "peopleAmount-error" : undefined
                      }
                      aria-invalid={!!errors.peopleAmount}
                    />
                    <Select.Content position="popper" sideOffset={6}>
                      <Select.Item value="1">
                        1 pessoa — {formatCurrency(subscriptionPrices.single)}
                      </Select.Item>
                      <Select.Item value="2">
                        2 pessoas (casal) —{" "}
                        {formatCurrency(subscriptionPrices.couple)}
                      </Select.Item>
                      <Select.Item value="3">
                        3 pessoas — {formatCurrency(subscriptionPrices.three)}
                      </Select.Item>
                    </Select.Content>
                  </Select.Root>
                )}
              />
              {errors.peopleAmount && (
                <span className={formStyles.error}>
                  {errors.peopleAmount.message as string}
                </span>
              )}
            </div>

            <div className={formStyles.checkboxField}>
              <Controller
                name="consent"
                control={control}
                render={({ field }) => (
                  <>
                    <input
                      type="checkbox"
                      id="consent"
                      className={formStyles.checkbox}
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                    <label
                      htmlFor="consent"
                      className={formStyles.checkboxLabel}
                    >
                      Autorizo o uso dos meus dados (nome, WhatsApp e e-mail)
                      para receber comunicações sobre esta inscrição,
                      confirmação de pagamento e informações sobre o evento. Os
                      dados não serão compartilhados com terceiros.
                    </label>
                  </>
                )}
              />
            </div>
            {errors.consent && (
              <span className={formStyles.error}>
                {errors.consent.message as string}
              </span>
            )}
          </div>

          <div className={buttonsContainer}>
            <Button
              type="submit"
              size="4"
              radius="full"
              className={linkButtonTerracota}
            >
              Continuar para pagamento
            </Button>
          </div>
        </Flex>
      </form>
    </div>
  );
}
