import Image from "next/image";
import { event, organiser } from "@/config/event";
import { formatDateTime } from "@/lib/date";
import type { PaymentStatus, Receipt } from "./types";

const statuses: Record<PaymentStatus, { stamp: string; title: string; note: string; style: string }> = {
  paid: {
    stamp: "Paid",
    title: "Registration confirmed",
    note: "Save this receipt and show it at the venue. Our staff will give you your date and time slot.",
    style: "text-olive-700 pen-ring",
  },
  cash_due: {
    stamp: "Pay at venue",
    title: "Registered, payment due",
    note: `Pay ₹${event.feeInr} in cash at the venue and show this receipt. Your place is confirmed once you pay.`,
    style: "text-black pen-ring-gold",
  },
  pending: {
    stamp: "Processing",
    title: "Waiting for your bank",
    note: "This page updates by itself. Please do not pay again. If money was taken and this does not change, call us with your ARS ID.",
    style: "text-black pen-ring-gold",
  },
  failed: {
    stamp: "Not paid",
    title: "Payment did not go through",
    note: "Your details are saved. Try the payment again. If money was taken, call us with your ARS ID before paying again.",
    style: "text-error pen-ring-error",
  },
};

const amountLabels: Record<PaymentStatus, string> = {
  paid: "Amount paid",
  cash_due: "Amount to pay",
  pending: "Amount",
  failed: "Amount to pay",
};

const sportNames = { cricket: "Cricket", football: "Football" };

const getDetails = (receipt: Receipt) => {
  return [
    { label: "Player", value: receipt.studentName },
    { label: "Sport", value: sportNames[receipt.sport] },
    { label: "Contact", value: receipt.contactNumber },
    { label: "Registered on", value: formatDateTime(receipt.registeredAt) },
    { label: "Payment by", value: receipt.paymentMethod === "cash" ? "Cash" : "UPI" },
    { label: "Cashfree payment ID", value: receipt.cashfreePaymentId },
    { label: "Paid on", value: receipt.paidAt && formatDateTime(receipt.paidAt) },
  ].filter((detail) => detail.value);
};

export const ReceiptCard = ({ receipt }: { receipt: Receipt }) => {
  const status = statuses[receipt.paymentStatus];
  return (
    <article className="ticket bg-white">
      <header className="flex items-center justify-between gap-4 px-5 py-4">
        <Image src="/images/brand/ars-kreed-logo.png" alt="ARS Kreed" width={900} height={467} loading="eager" sizes="96px" className="h-auto w-24" />
        <p className="text-right font-heading leading-tight">
          <span className="block font-bold">
            {event.name} {event.edition}
          </span>
          <span className="text-sm">Registration Receipt</span>
        </p>
      </header>

      <div className="relative overflow-hidden bg-black px-5 py-4 text-white">
        <span aria-hidden="true" className="runner absolute top-2 -right-4 aspect-[176/98] w-32" />
        <p className="relative text-sm text-gold-300">ARS ID</p>
        <p className="relative font-heading text-3xl leading-tight font-extrabold text-gold-500">{receipt.arsId}</p>
      </div>

      <div role="status" className="px-5 pt-5">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-heading text-xl leading-tight font-bold">{status.title}</h1>
          <p className={`shrink-0 -rotate-6 px-5 py-2.5 font-heading text-lg leading-none font-extrabold ${status.style}`}>{status.stamp}</p>
        </div>
        <p className="mt-2 text-[15px] leading-snug">{status.note}</p>
      </div>

      <dl className="px-5 pt-4 pb-6 text-[15px]">
        {getDetails(receipt).map((detail) => (
          <div key={detail.label} className="flex justify-between gap-5 border-b border-dashed border-olive-500 py-2">
            <dt className="shrink-0 text-olive-700">{detail.label}</dt>
            <dd className="min-w-0 text-right font-semibold wrap-break-word">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <div className="border-t-2 border-dashed border-olive-500 px-5 py-4">
        <p className="flex items-baseline justify-between font-heading font-bold">
          {amountLabels[receipt.paymentStatus]}
          <span className="text-3xl font-extrabold">₹{receipt.amountInr}</span>
        </p>
        <p className="mt-2 text-sm leading-snug">
          {event.venue}
          <br />
          {organiser.name}
          <br />
          {organiser.phone}
        </p>
      </div>
    </article>
  );
};
