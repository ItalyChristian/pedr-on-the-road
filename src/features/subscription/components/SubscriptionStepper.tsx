"use client";

import type { EventDetails } from "@/src/features/event/types";
import { colors } from "@/src/shared/styles/colors.css";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { submitSubscription, uploadReceipt } from "../cloudinary";
import { formatCurrency } from "../formatCurrency";
import { useSubscriptionForm } from "../useSubscriptionForm";
import type { SubscriptionFormValues } from "../validations";
import { RegistrationStepper } from "./RegistrationStepper/RegistrationStepper";
import { StepConfirmation } from "./StepConfirmation/StepConfirmation";
import { StepData } from "./StepData/StepData";
import { StepPayment } from "./StepPayment/StepPayment";

interface Props {
  event: EventDetails;
}

export const SubscriptionStepper = ({ event }: Props) => {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [dadosConfirmacao, setDadosConfirmacao] = useState({
    nome: "",
    evento: "",
    valor: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInProgress = useRef(false);

  // UM formulário só para todos os steps
  const form = useSubscriptionForm(event.slug);

  const getSubscriptionPrice = (
    peopleAmount: SubscriptionFormValues["peopleAmount"],
  ) => {
    if (peopleAmount === "1") return event.subscriptionPrices.single;
    if (peopleAmount === "2") return event.subscriptionPrices.couple;
    return event.subscriptionPrices.three;
  };

  // Step 1: valida apenas os campos do StepData
  const handleDataNext = async () => {
    const isValid = await form.trigger([
      "name",
      "whatsapp",
      "email",
      "peopleAmount",
      "consent",
    ]);
    if (!isValid) return;

    const values = form.getValues();
    const peopleLabel = values.peopleAmount === "2" ? " (casal)" : "";
    const valorLabel = `${formatCurrency(getSubscriptionPrice(values.peopleAmount))}${peopleLabel}`;

    setDadosConfirmacao({
      nome: values.name,
      evento: event.title,
      valor: valorLabel,
    });
    setStep(2);
  };

  // Step 2: valida os campos do pagamento e envia para Cloudinary + Sheets
  const handlePaymentNext = async () => {
    const isValid = await form.trigger([
      "receipt",
      "observation",
      "pixResponsibility",
    ]);
    if (!isValid) return;
    if (submissionInProgress.current) return;

    submissionInProgress.current = true;
    setIsSubmitting(true);

    const values = form.getValues();
    const price = getSubscriptionPrice(values.peopleAmount);

    try {
      // 1. Upload do comprovante para o Cloudinary
      const receiptUrl = await uploadReceipt(values.receipt);

      // 2. Envio para a planilha via Apps Script
      await submitSubscription({
        name: values.name,
        whatsapp: values.whatsapp,
        email: values.email,
        event: event.title,
        peopleAmount: values.peopleAmount,
        price: formatCurrency(price),
        receiptUrl,
        observation: values.observation,
      });

      toast.success("Inscrição enviada! Aguardando confirmação do pagamento.");

      setStep(3);
    } catch (err) {
      console.error(err);
      toast.error("Erro ao enviar a inscrição. Tente novamente.");
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  const selectedPeopleAmount = form.watch("peopleAmount");
  const amount = selectedPeopleAmount
    ? getSubscriptionPrice(selectedPeopleAmount)
    : 0;

  return (
    <main
      style={{
        background: colors.linen,
        minHeight: "100vh",
        padding: "40px 1.5rem 80px",
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <RegistrationStepper currentStep={step} />

        <FormProvider {...form}>
          {step === 1 && (
            <StepData
              onNext={handleDataNext}
              eventTitle={event.title}
              subscriptionPrices={event.subscriptionPrices}
            />
          )}
          {step === 2 && (
            <StepPayment
              onNext={handlePaymentNext}
              onBack={() => setStep(1)}
              amount={amount}
              isSubmitting={isSubmitting}
            />
          )}
          {step === 3 && (
            <StepConfirmation
              dados={dadosConfirmacao}
              onBackToSite={() => router.push(`/evento/${event.slug}`)}
            />
          )}
        </FormProvider>
      </div>
    </main>
  );
};
