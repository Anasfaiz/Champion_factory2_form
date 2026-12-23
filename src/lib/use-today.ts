import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const readToday = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

/** Today as YYYY-MM-DD on the player's device. Empty while the page is prerendered. */
export const useToday = () => useSyncExternalStore(subscribe, readToday, () => "");
