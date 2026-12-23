import { useCallback, useEffect, useState } from "react";
import { getReceipt } from "@/services/receipt";
import type { Receipt } from "./types";

const RECHECK_MS = 5000;
const MAX_RECHECKS = 24;

/** Loads the receipt. While a UPI payment is pending, checks again every 5 seconds for 2 minutes. */
export const useReceipt = (token: string | null) => {
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [checks, setChecks] = useState(0);

  const load = useCallback(async () => {
    if (!token) return;
    try {
      setReceipt(await getReceipt(token));
      setHasFailed(false);
    } catch (error) {
      console.error(error);
      setHasFailed(true);
    }
    setChecks((n) => n + 1);
  }, [token]);

  const isPending = receipt?.paymentStatus === "pending";
  useEffect(() => {
    const isFirst = checks === 0;
    if (!isFirst && (!isPending || checks > MAX_RECHECKS)) return;
    const timer = setTimeout(load, isFirst ? 0 : RECHECK_MS);
    return () => clearTimeout(timer);
  }, [checks, isPending, load]);

  return { receipt, hasFailed: hasFailed || !token, reload: load };
};
