"use client";

import { useEffect, useMemo, type SubmitEvent } from "react";
import { FormHeader } from "@/components/layout/form-header";
import { event, organiser } from "@/config/event";
import { GuardianSection } from "./sections/guardian-section";
import { PersonalSection } from "./sections/personal-section";
import { SportPaymentSection } from "./sections/sport-payment-section";
import { useRegistrationForm } from "./use-registration-form";
import { photoError } from "./validation";

const usePhotoUrl = (photo: File | null) => {
  const url = useMemo(() => (photo && !photoError(photo) ? URL.createObjectURL(photo) : null), [photo]);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);
  return url;
};

export const RegistrationForm = () => {
  const form = useRegistrationForm();
  const photoUrl = usePhotoUrl(form.values.photo);
  const isCash = form.values.paymentMethod === "cash";

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const errors = await form.submit();
    const firstInvalid = Array.from(formElement.querySelectorAll("input")).find((input) => input.id && input.id in errors);
    firstInvalid?.focus();
  };

  return (
    <main className="mx-auto max-w-xl border-gold-500 sm:my-6 sm:border-2">
      <FormHeader />
      <form noValidate onSubmit={handleSubmit} className="doodles-light grid gap-5 px-4 py-4 sm:px-6">
        <PersonalSection form={form} photoUrl={photoUrl} />
        <GuardianSection form={form} />
        <SportPaymentSection form={form} />
        <div className="grid gap-3">
          {form.status === "failed" && (
            <p role="alert" className="border-l-4 border-error bg-white px-4 py-3 text-base">
              Your registration was not sent. Your details are still on this page. Check your internet and try again, or call {organiser.phone}.
            </p>
          )}
          <div className="flex flex-col gap-3 doodles bg-black p-3 text-white">
            <p className="flex grow items-center justify-between gap-3 font-heading font-semibold">
              Registration fee
              <span className="pen-ring draw-in px-5 py-1.5 text-2xl font-extrabold text-gold-500">₹{event.feeInr}</span>
            </p>
            <button
              type="submit"
              disabled={form.status === "sending"}
              className="min-h-12 rounded-sm bg-gold-500 px-7 text-base font-bold text-black hover:bg-gold-300 disabled:opacity-60"
            >
              {form.status === "sending" ? "Sending…" : isCash ? "Register and pay cash at venue" : `Pay ₹${event.feeInr} and register`}
            </button>
          </div>
          <p className="text-sm">
            Fields marked <span className="text-error">*</span> are required. Our staff will give you your date and time slot.
          </p>
        </div>
      </form>
    </main>
  );
};
