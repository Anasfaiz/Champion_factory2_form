"use client";

import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { organiser } from "@/config/event";
import { openCashfree } from "@/services/cashfree";
import { ReceiptCard } from "./receipt-card";
import { useReceipt } from "./use-receipt";

const buttonStyle = "grid min-h-12 w-full place-items-center rounded-sm bg-gold-500 px-6 text-base font-bold text-black hover:bg-gold-300";

const Notice = ({ children }: { children: ReactNode }) => (
  <div role="status" className="grid gap-4 bg-white p-6 text-base">
    {children}
  </div>
);

const PayAgainButton = ({ amountInr, paymentSessionId }: { amountInr: number; paymentSessionId: string }) => {
  const [hasFailed, setHasFailed] = useState(false);
  const pay = () => {
    setHasFailed(false);
    openCashfree(paymentSessionId).catch(() => setHasFailed(true));
  };
  return (
    <>
      {hasFailed && (
        <p role="alert" className="border-l-4 border-error bg-white px-4 py-3">
          The payment page did not open. Check your internet and try again, or call {organiser.phone}.
        </p>
      )}
      <button type="button" onClick={pay} className={buttonStyle}>
        Pay ₹{amountInr} again
      </button>
    </>
  );
};

export const ReceiptPage = () => {
  const { receipt, hasFailed, reload } = useReceipt(useSearchParams().get("token"));

  return (
    <main className="olive-gradient min-h-dvh px-4 py-6">
      <div className="mx-auto grid max-w-md gap-4">
        {receipt && <ReceiptCard receipt={receipt} />}
        {receipt?.paymentStatus === "failed" && receipt.paymentSessionId && (
          <PayAgainButton amountInr={receipt.amountInr} paymentSessionId={receipt.paymentSessionId} />
        )}
        {receipt && ["paid", "cash_due"].includes(receipt.paymentStatus) && (
          <button type="button" onClick={() => window.print()} className={`${buttonStyle} print:hidden`}>
            Save receipt
          </button>
        )}
        {!receipt && !hasFailed && <Notice>Loading your receipt…</Notice>}
        {!receipt && hasFailed && (
          <Notice>
            <p>
              Your receipt could not be opened. Check your internet and try again, or call {organiser.phone}. Please do not pay again.
            </p>
            <button type="button" onClick={reload} className={buttonStyle}>
              Try again
            </button>
          </Notice>
        )}
      </div>
    </main>
  );
};
