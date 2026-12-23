import type { PaymentStatus, Receipt } from "./types";

const base: Receipt = {
  arsId: "ARS-CF2-0001",
  studentName: "Sample Player",
  sport: "football",
  contactNumber: "******3210",
  amountInr: 499,
  paymentMethod: "upi",
  paymentStatus: "paid",
  registeredAt: "2026-12-26T10:12:00+05:30",
};

/** Made-up receipts for checking the design. Development only: /receipt?token=sample-paid */
export const samples: Record<PaymentStatus, Receipt> = {
  paid: { ...base, paidAt: "2026-12-26T10:15:00+05:30", cashfreePaymentId: "0000000000" },
  cash_due: { ...base, paymentMethod: "cash", paymentStatus: "cash_due" },
  pending: { ...base, paymentStatus: "pending" },
  failed: { ...base, paymentStatus: "failed", paymentSessionId: "sample" },
};
