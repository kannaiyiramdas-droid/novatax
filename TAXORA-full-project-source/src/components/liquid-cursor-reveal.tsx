"use client";

import { useEffect } from "react";

export default function LiquidCursorReveal() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const paint = () => {
      root.style.setProperty("--liquid-cursor-x", `${x}px`);
      root.style.setProperty("--liquid-cursor-y", `${y}px`);
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
      root.classList.add("has-liquid-pointer");
    };

    const onPointerLeave = () => root.classList.remove("has-liquid-pointer");

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("has-liquid-pointer");
      root.style.removeProperty("--liquid-cursor-x");
      root.style.removeProperty("--liquid-cursor-y");
    };
  }, []);

  return <div aria-hidden="true" className="liquid-cursor-reveal" />;
}
