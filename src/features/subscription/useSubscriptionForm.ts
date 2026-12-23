"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { subscriptionSchema, type SubscriptionFormValues } from "./validations";

export function useSubscriptionForm(eventId: string) {
  return useForm<SubscriptionFormValues>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      email: "",
      eventId,
      peopleAmount: undefined,
      consent: false,
      receipt: undefined,
      observation: "",
      pixResponsibility: false,
    },
    mode: "onBlur",
  });
}
