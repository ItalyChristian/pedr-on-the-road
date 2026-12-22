"use client";

import type { EventDetails } from "@/src/features/event/types";
import { colors } from "@/src/shared/styles/colors.css";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatCurrency } from "../formatCurrency";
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

  const getSubscriptionPrice = (
    peopleAmount: RegistrationFormValues["peopleAmount"],
  ) => {
    if (peopleAmount === "1") return event.subscriptionPrices.single;
    if (peopleAmount === "2") return event.subscriptionPrices.couple;
    return event.subscriptionPrices.three;
  };

  const handleDataNext = (values: RegistrationFormValues) => {
    const peopleLabel = values.peopleAmount === "2" ? " (casal)" : "";
    const valorLabel = `${formatCurrency(getSubscriptionPrice(values.peopleAmount))}${peopleLabel}`;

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

  const selectedPeopleAmount = dataForm.watch("peopleAmount");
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

        {step === 1 && (
          <StepData
            form={dataForm}
            onNext={handleDataNext}
            eventTitle={event.title}
            subscriptionPrices={event.subscriptionPrices}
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
