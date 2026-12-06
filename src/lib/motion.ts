"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);
  // Pens draw on a pathLength=1 dash. CSSPlugin rounds px values by default,
  // which would snap those offsets straight from 1 to 0, so keep fractions.
  gsap.defaults({ ease: "expo.out", duration: 1.2, autoRound: false });
}

export { gsap, ScrollTrigger, MotionPathPlugin, useGSAP };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";

type LenisLike = { scrollTo: (target: Element | number, opts?: Record<string, unknown>) => void };

/** Smoothly scroll to a section id, using Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(el, { duration: 1.6, offset: 0 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  // move focus for keyboard and screen reader users
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/** Prepare every `.pen` path inside root so it can be drawn from 0 → 1. */
export function primePens(root: Element | null, selector = ".pen") {
  if (!root) return [] as SVGPathElement[];
  const pens = Array.from(root.querySelectorAll<SVGPathElement>(selector));
  pens.forEach((p) => {
    p.setAttribute("pathLength", "1");
    gsap.set(p, { strokeDasharray: 1, strokeDashoffset: 1 });
  });
  return pens;
}
