"use client";

import type { EventDetails } from "@/src/features/event/types";
import { colors } from "@/src/shared/styles/colors.css";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { RegistrationFormValues } from "../validations";
import { RegistrationStepper } from "./RegistrationStepper/RegistrationStepper";
import { StepConfirmation } from "./StepConfirmation/StepConfirmation";
import { StepData } from "./StepData/StepData";
import { useRegistrationForm } from "./StepData/useRegistrationForm";
import { StepPayment } from "./StepPayment/StepPayment";
import { usePaymentForm } from "./StepPayment/usePaymentForm";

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

  const dataForm = useRegistrationForm(event.slug);
  const paymentForm = usePaymentForm();

  const handleDataNext = (values: RegistrationFormValues) => {
    const valorLabel =
      values.peopleAmount === "1"
        ? "R$ 120"
        : values.peopleAmount === "2"
          ? "R$ 240 (casal)"
          : "R$ 360";

    setDadosConfirmacao({
      nome: values.name,
      evento: event.title,
      valor: valorLabel,
    });
    setStep(2);
  };

  const handlePaymentNext = () => {
    setStep(3);
  };

  const valorPorPessoa = 120;
  const amountRaw = Number(dataForm.watch("peopleAmount") ?? "2");
  const amount = amountRaw * valorPorPessoa;

  return (
    <main
      style={{
        background: colors.linen,
        minHeight: "100vh",
        padding: "40px 24px 80px",
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <RegistrationStepper currentStep={step} />

        {step === 1 && (
          <StepData
            form={dataForm}
            onNext={handleDataNext}
            eventTitle={event.title}
          />
        )}
        {step === 2 && (
          <StepPayment
            form={paymentForm}
            onNext={handlePaymentNext}
            onBack={() => setStep(1)}
            amount={amount}
          />
        )}
        {step === 3 && (
          <StepConfirmation
            dados={dadosConfirmacao}
            onBackToSite={() => router.push(`/evento/${event.slug}`)}
          />
        )}
      </div>
    </main>
  );
};
