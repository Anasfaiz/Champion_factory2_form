import { useRouter } from "next/navigation";
import { useState } from "react";
import { openCashfree } from "@/services/cashfree";
import { submitRegistration } from "@/services/registration";
import { useToday } from "@/lib/use-today";
import type { RegistrationInput } from "./types";
import { clean, emptyValues, validate, type FormErrors, type FormValues, type TextField } from "./validation";

export type RegistrationFormState = ReturnType<typeof useRegistrationForm>;

type Status = "editing" | "sending" | "failed";

const toInput = (values: FormValues) => {
  const trimmed = Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, typeof value === "string" ? value.trim() : value]),
  );
  // Safe once validate() has passed: every choice comes from options.ts.
  return trimmed as RegistrationInput;
};

export const useRegistrationForm = () => {
  const router = useRouter();
  const today = useToday();
  const [values, setValues] = useState(emptyValues);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [showAll, setShowAll] = useState(false);
  const [status, setStatus] = useState<Status>("editing");

  const allErrors = validate(values, today);
  const errorFor = (field: keyof FormValues) =>
    showAll || touched[field] ? allErrors[field] : undefined;

  const setField = (field: TextField, text: string) =>
    setValues((current) => ({ ...current, [field]: clean(field, text) }));
  const setPhoto = (photo: File | null) => {
    setValues((current) => ({ ...current, photo }));
    setTouched((current) => ({ ...current, photo: true }));
  };
  /** Leaving an empty field is not a mistake yet, so only check it once it has an answer. */
  const blurField = (field: TextField) => {
    if (values[field]) setTouched((current) => ({ ...current, [field]: true }));
  };

  /** Returns the errors that stopped the form from being sent. */
  const submit = async (): Promise<FormErrors> => {
    if (status === "sending") return {};
    setShowAll(true);
    if (Object.keys(allErrors).length > 0) return allErrors;

    setStatus("sending");
    try {
      const { paymentSessionId, receiptToken } = await submitRegistration(toInput(values));
      const showReceipt = () => router.push(`/receipt?token=${encodeURIComponent(receiptToken)}`);
      if (!paymentSessionId) {
        showReceipt();
        return {};
      }
      // Already registered here, so a payment problem goes to the receipt, where they can pay again.
      await openCashfree(paymentSessionId).catch(showReceipt);
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
    return {};
  };

  return { today, values, status, errorFor, setField, setPhoto, blurField, submit };
};
