"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const spring = { stiffness: 260, damping: 22, mass: 0.5 };

/** Ring that trails the mouse. Hidden for touch and reduced motion. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(-100, spring);
  const y = useSpring(-100, spring);

  useEffect(() => {
    if (
      !matchMedia("(pointer: fine)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const hot = (e.target as Element).closest?.("a, button, input, textarea, [data-hot]");
      ref.current?.classList.add("live");
      ref.current?.classList.toggle("hot", !!hot);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [x, y]);

  return <motion.div ref={ref} className="cursor" style={{ x, y }} aria-hidden="true" />;
}

/** Pulls its child slightly towards the mouse. */
export function Magnetic({ children }: { children: ReactNode }) {
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const x = useSpring(dx, spring);
  const y = useSpring(dy, spring);

  return (
    <motion.span
      className="magnetic"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        dx.set((e.clientX - box.left - box.width / 2) * 0.28);
        dy.set((e.clientY - box.top - box.height / 2) * 0.28);
      }}
      onPointerLeave={() => {
        dx.set(0);
        dy.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
