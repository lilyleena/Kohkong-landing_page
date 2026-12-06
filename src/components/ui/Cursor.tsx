"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * A small sand dot that trails the pointer. Over anything carrying
 * data-cursor="Label" it opens into a ring with that label.
 * Fine pointers only; touch devices keep the native behaviour.
 */
export function Cursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor ?? null);
    };
    const leave = () => setHidden(true);
    // the page can slide under a resting pointer, so re-read the target on scroll
    const rescan = () => {
      const el = document.elementFromPoint(x.get(), y.get());
      setLabel(el?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? null);
    };
    window.addEventListener("scroll", rescan, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", rescan);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  const open = Boolean(label);
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center border border-sand text-sand"
        animate={{
          width: open ? 96 : 10,
          height: open ? 96 : 10,
          borderRadius: 999,
          backgroundColor: open ? "rgba(7,31,43,0.55)" : "rgba(233,221,199,1)",
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        style={{ mixBlendMode: open ? "normal" : "difference" }}
      >
        <AnimatePresence>
          {open && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="font-hand text-2xl leading-none"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
