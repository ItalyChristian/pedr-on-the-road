"use client";

import { colors } from "@/src/shared/styles/colors.css";
import * as formStyles from "@/src/shared/styles/components/form.css";
import { Button, Flex, Select, TextField } from "@radix-ui/themes";
import { Controller } from "react-hook-form";
import { RegistrationFormValues } from "../../validations";
import * as styles from "./step-data.css";
import type { useRegistrationForm } from "./useRegistrationForm";

interface Props {
  form: ReturnType<typeof useRegistrationForm>;
  onNext: (values: RegistrationFormValues) => void;
}

export function StepData({ form, onNext }: Props) {
  const {
    control,
    formState: { errors },
  } = form;

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Inscrição no Evento</h1>
      <p className={styles.sub}>
        Preencha seus dados para reservar sua vaga no 1º Encontro de Motorhome
        de Campo Largo.
      </p>

      <form onSubmit={form.handleSubmit(onNext)}>
        <Flex direction="column" gap="4">
          <div className={formStyles.field}>
            <label className={formStyles.label}>Nome completo *</label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField.Root
                  {...field}
                  placeholder="Ex.: Maria Silva"
                  size="3"
                  radius="large"
                  color={errors.name ? "red" : undefined}
                />
              )}
            />
            {errors.name && (
              <span className={formStyles.error}>{errors.name.message}</span>
            )}
          </div>

          <div className={formStyles.row}>
            <div className={formStyles.field}>
              <label className={formStyles.label}>WhatsApp *</label>
              <Controller
                name="whatsapp"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    {...field}
                    placeholder="(41) 99999-9999"
                    size="3"
                    radius="large"
                    color={errors.whatsapp ? "red" : undefined}
                  />
                )}
              />
              {errors.whatsapp && (
                <span className={formStyles.error}>
                  {errors.whatsapp.message}
                </span>
              )}
            </div>
            <div className={formStyles.field}>
              <label className={formStyles.label}>E-mail</label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    {...field}
                    placeholder="voce@email.com"
                    size="3"
                    radius="large"
                  />
                )}
              />
            </div>
          </div>

          <div className={formStyles.row}>
            <div className={formStyles.field}>
              <label className={formStyles.label}>Evento *</label>
              <Controller
                name="eventId"
                control={control}
                render={({ field }) => (
                  <Select.Root
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <Select.Trigger className={formStyles.selectTrigger} />
                    <Select.Content>
                      <Select.Item value="1">
                        1º Encontro de Motorhome — Campo Largo (06 a 08/11)
                      </Select.Item>
                      <Select.Item value="2">
                        Rota do Lago — Lagoa Bonita (24 a 25/01)
                      </Select.Item>
                    </Select.Content>
                  </Select.Root>
                )}
              />
            </div>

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
                    <Select.Trigger className={formStyles.selectTrigger} />
                    <Select.Content>
                      <Select.Item value="1">1 pessoa — R$ 120</Select.Item>
                      <Select.Item value="2">
                        2 pessoas (casal) — R$ 240
                      </Select.Item>
                      <Select.Item value="3">3 pessoas — R$ 360</Select.Item>
                    </Select.Content>
                  </Select.Root>
                )}
              />
            </div>
          </div>

          <Button
            type="submit"
            size="4"
            radius="full"
            style={{ background: colors.terracota }}
          >
            Continuar para pagamento →
          </Button>
        </Flex>
      </form>
    </div>
  );
}
