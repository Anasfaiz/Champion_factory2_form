import { samples } from "@/features/receipt/samples";
import type { PaymentStatus, Receipt } from "@/features/receipt/types";

/** Contract: docs/api-contract.md */
export const getReceipt = async (token: string): Promise<Receipt> => {
  if (process.env.NODE_ENV === "development" && token.startsWith("sample-")) {
    return samples[token.slice("sample-".length) as PaymentStatus];
  }
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) throw new Error("NEXT_PUBLIC_API_URL is not set");

  const response = await fetch(`${baseUrl}/receipts/${encodeURIComponent(token)}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Receipt not loaded (${response.status})`);
  return response.json();
};
