"use client";

import { colors } from "@/src/shared/styles/colors.css";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RegistrationStepper } from "./RegistrationStepper/RegistrationStepper";
import { StepConfirmation } from "./StepConfirmation/StepConfirmation";
import { StepData } from "./StepData/StepData";
import { useRegistrationForm } from "./StepData/useRegistrationForm";
import { StepPayment } from "./StepPayment/StepPayment";
import { usePaymentForm } from "./StepPayment/usePaymentForm";

export const SubscriptionStepper = () => {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [dadosConfirmacao, setDadosConfirmacao] = useState({
    nome: "",
    evento: "",
    valor: "",
  });

  const dataForm = useRegistrationForm();
  const paymentForm = usePaymentForm();

  const handleDataNext = (values: any) => {
    const eventoLabel =
      values.eventoId === "1"
        ? "1º Encontro de Motorhome — Campo Largo"
        : "Rota do Lago — Lagoa Bonita";
    const valorLabel =
      values.quantidadePessoas === "1"
        ? "R$ 120"
        : values.quantidadePessoas === "2"
          ? "R$ 240 (casal)"
          : "R$ 360";

    setDadosConfirmacao({
      nome: values.nome,
      evento: eventoLabel,
      valor: valorLabel,
    });
    setStep(2);
  };

  const handlePaymentNext = () => {
    // Aqui você enviaria os dados + comprovante para o backend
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

        {step === 1 && <StepData form={dataForm} onNext={handleDataNext} />}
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
            onBackToSite={() =>
              router.push(`/event/${dataForm.getValues("eventId")}`)
            }
          />
        )}
      </div>
    </main>
  );
};
