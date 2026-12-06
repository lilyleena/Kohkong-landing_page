"use client";

import { useEffect, useRef } from "react";

/**
 * Hand-drawn "line boil": a turbulence displacement whose seed hops a few
 * times per second, the way frame-by-frame 2D animation wobbles.
 * Any SVG group with filter="url(#boil)" picks it up.
 */
export function BoilFilter() {
  const turb = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seeds = [2, 7, 13];
    let i = 0;
    let visible = !document.hidden;
    const onVis = () => (visible = !document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const id = window.setInterval(() => {
      if (!visible || !turb.current) return;
      i = (i + 1) % seeds.length;
      turb.current.setAttribute("seed", String(seeds[i]));
    }, 125);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <svg aria-hidden width="0" height="0" className="absolute" focusable="false">
      <defs>
        <filter id="boil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
