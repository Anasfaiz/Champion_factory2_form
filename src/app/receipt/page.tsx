import type { Metadata } from "next";
import { Suspense } from "react";
import { ReceiptPage } from "@/features/receipt/receipt-page";

// The link holds a private token, so keep it out of search engines and other sites' logs.
export const metadata: Metadata = {
  title: "Registration Receipt | Champions Factory Edition 2",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Page() {
  return (
    <Suspense>
      <ReceiptPage />
    </Suspense>
  );
}
