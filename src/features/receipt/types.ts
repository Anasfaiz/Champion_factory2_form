import type { PaymentMethod, Sport } from "@/features/registration/types";

/**
 * paid: Cashfree confirmed the money
 * cash_due: registered, will pay cash at the venue
 * pending: UPI payment started, bank has not confirmed yet
 * failed: UPI payment did not go through
 */
export type PaymentStatus = "paid" | "cash_due" | "pending" | "failed";

/** What the backend returns for one receipt. Mirrors docs/api-contract.md. */
export type Receipt = {
  arsId: string;
  studentName: string;
  sport: Sport;
  /** Already masked by the backend, for example ******3210 */
  contactNumber: string;
  amountInr: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  /** ISO date and time */
  registeredAt: string;
  /** ISO date and time. Only when paid. */
  paidAt?: string;
  /** Cashfree cf_payment_id. Only for UPI, once Cashfree has made one. */
  cashfreePaymentId?: string;
  /** Cashfree payment_session_id for trying again. Only when failed. */
  paymentSessionId?: string;
};
