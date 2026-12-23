type CashfreeSdk = (options: { mode: "sandbox" | "production" }) => {
  checkout: (options: { paymentSessionId: string; redirectTarget: "_self" }) => Promise<unknown>;
};

declare global {
  interface Window {
    Cashfree?: CashfreeSdk;
  }
}

// Cashfree requires its script to be loaded from its own server, not bundled.
const SDK_URL = "https://sdk.cashfree.com/js/v3/cashfree.js";

const loadSdk = () =>
  new Promise<CashfreeSdk>((resolve, reject) => {
    if (window.Cashfree) return resolve(window.Cashfree);
    const script = document.createElement("script");
    script.src = SDK_URL;
    script.onload = () => (window.Cashfree ? resolve(window.Cashfree) : reject(new Error("Cashfree did not start")));
    script.onerror = () => {
      script.remove();
      reject(new Error("Cashfree did not load"));
    };
    document.head.append(script);
  });

/** Leaves the site for Cashfree's payment page. Cashfree sends the player back to /receipt. */
export const openCashfree = async (paymentSessionId: string) => {
  const sdk = await loadSdk();
  const mode = process.env.NEXT_PUBLIC_CASHFREE_MODE === "production" ? "production" : "sandbox";
  await sdk({ mode }).checkout({ paymentSessionId, redirectTarget: "_self" });
};
