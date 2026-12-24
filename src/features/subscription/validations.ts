import { z } from "zod";

export const registrationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(5, "Nome deve ter pelo menos 5 caracteres")
    .max(60),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\(\d{2}\) \d{5}-\d{4}$/, "WhatsApp inválido"),

  email: z
    .string()
    .trim()
    .min(10, "O e-mail deve ter pelo menos 10 caracteres")
    .email("E-mail inválido"),
  eventId: z.string().min(1, "Selecione um evento"),
  peopleAmount: z.enum(["1", "2", "3"], {
    message: "Selecione a quantidade de pessoas",
  }),
  consent: z.boolean().refine((v) => v === true, {
    message: "É necessário autorizar o uso dos dados para continuar",
  }),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const paymentSchema = z.object({
  receipt: z
    .instanceof(File, { message: "Envie o comprovante de pagamento" })
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "O arquivo deve ter no máximo 5MB",
    )
    .refine(
      (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "Formato inválido. Envie JPG, PNG ou WebP",
    ),
  observation: z.string().optional(),
  pixResponsibility: z.boolean().refine((v) => v === true, {
    message: "É necessário confirmar a conferência dos dados do PIX",
  }),
});

export type PaymentFormValues = z.infer<typeof paymentSchema>;

export const subscriptionSchema = registrationSchema.merge(paymentSchema);
export type SubscriptionFormValues = z.infer<typeof subscriptionSchema>;
