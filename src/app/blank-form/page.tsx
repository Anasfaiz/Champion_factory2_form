import type { Metadata } from "next";
import { PrintableForm } from "@/features/registration/components/printable-form";

export const metadata: Metadata = { robots: { index: false } };

/** Source of the one blank A4 form that is printed in bulk. Not linked from the site. */
export default function BlankFormPage() {
  return <PrintableForm />;
}
