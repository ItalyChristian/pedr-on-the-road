"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  registrationSchema,
  type RegistrationFormValues,
} from "../../validations";

export function useRegistrationForm(eventId: string) {
  return useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      email: "",
      eventId,
      peopleAmount: "2",
    },
    mode: "onBlur",
  });
}
