"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { paymentSchema, type PaymentFormValues } from "../../validations";

export function usePaymentForm() {
  return useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      receipt: undefined,
      observation: "",
      pixResponsibility: false,
    },
    mode: "onBlur",
  });
}
