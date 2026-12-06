"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** small file for phones / low-density screens */
  src: string;
  /** larger file for wide, high-density screens */
  srcLarge?: string;
  poster: string;
  className?: string;
};

/**
 * Silent ambient footage. Loads nothing until it nears the viewport, plays only
 * while visible, and never plays for reduced-motion or data-saver visitors:
 * they keep the still poster underneath. Fades in once frames are moving so
 * the poster → video hand-off is invisible.
 */
export function LoopVideo({ src, srcLarge, poster, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;

    const wide = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1700;
    const file = wide && srcLarge ? srcLarge : src;
    const onPlaying = () => el.setAttribute("data-playing", "");
    el.addEventListener("playing", onPlaying);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.getAttribute("src")) el.setAttribute("src", file);
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeEventListener("playing", onPlaying);
    };
  }, [src, srcLarge]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden
      tabIndex={-1}
      className={`opacity-0 transition-opacity duration-[1.2s] data-[playing]:opacity-100 ${className}`}
    />
  );
}
