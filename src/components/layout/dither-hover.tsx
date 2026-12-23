"use client";

import { useEffect } from "react";

/** Tells the CSS where the mouse is, so the background dots thicken around it. */
export const DitherHover = () => {
  useEffect(() => {
    const follow = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      document.body.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.body.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, []);
  return null;
};
