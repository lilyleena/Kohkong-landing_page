"use client";

import { gsap, primePens } from "./motion";

/**
 * Declarative scroll reveals. Call inside a gsap.matchMedia() motion context.
 *  data-reveal="lines"  → children .line-mask > span rise from below a mask
 *  data-reveal="fade"   → soft rise + fade
 *  data-reveal="clip"   → photo wipes open (data-dir = up | left | right), inner img settles
 *  data-reveal="pen"    → svg .pen strokes draw themselves
 *  data-parallax="n"    → element drifts n * 100 % of its height while it crosses the viewport
 */
export function setupReveals(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    const spans = el.querySelectorAll(".line-mask > span");
    gsap.fromTo(
      spans,
      { yPercent: 115, rotate: 2 },
      {
        yPercent: 0,
        rotate: 0,
        duration: 1.5,
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 36, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.4,
        delay: Number(el.dataset.delay ?? 0),
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
    const dir = el.dataset.dir ?? "up";
    const from =
      dir === "left"
        ? "inset(0% 100% 0% 0%)"
        : dir === "right"
          ? "inset(0% 0% 0% 100%)"
          : "inset(100% 0% 0% 0%)";
    const img = el.querySelector("img");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" });
    if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2.2, ease: "expo.out" }, 0.1);
  });

  root.querySelectorAll<HTMLElement>('[data-reveal="pen"]').forEach((el) => {
    const pens = primePens(el);
    gsap.to(pens, {
      strokeDashoffset: 0,
      duration: Number(el.dataset.duration ?? 1.4),
      ease: "power2.inOut",
      stagger: 0.08,
      delay: Number(el.dataset.delay ?? 0),
      scrollTrigger: { trigger: el, start: el.dataset.start ?? "top 85%", once: true },
    });
  });

  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amt = Number(el.dataset.parallax);
    gsap.fromTo(
      el,
      { yPercent: -amt * 100 },
      {
        yPercent: amt * 100,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}
