"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { scrollToId } from "@/lib/motion";

type Props = {
  label: string;
  target: string;
  icon?: "down" | "right";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Text CTA with a circular icon well that leans toward the pointer.
 * The label underline is drawn on hover.
 */
export function MagneticButton({ label, target, icon = "down", tone = "light", className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const Icon = icon === "down" ? ArrowDown : ArrowRight;
  const ink = tone === "light" ? "text-warm" : "text-ocean";
  const well =
    tone === "light"
      ? "border-warm/60 group-hover:bg-warm group-hover:text-ocean"
      : "border-ocean/50 group-hover:bg-ocean group-hover:text-warm";

  return (
    <motion.a
      ref={ref}
      href={`#${target}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToId(target);
      }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={`group relative inline-flex items-center gap-5 py-3 ${ink} ${className}`}
    >
      <span className="relative text-[0.95rem] font-medium uppercase tracking-[0.16em]">
        {label}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
      </span>
      <span
        className={`flex size-14 items-center justify-center rounded-full border transition-colors duration-500 ${well}`}
      >
        <Icon className="size-5 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={1.6} />
      </span>
    </motion.a>
  );
}
