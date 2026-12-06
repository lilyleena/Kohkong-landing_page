"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { setupReveals } from "@/lib/reveals";
import { finale } from "@/content/coast";
import { Lines } from "@/components/ui/Lines";
import { Gulls, Sun } from "@/components/doodles/Doodles";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Finale() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      mm.add(MOTION_OK, () => {
        if (root.current) setupReveals(root.current);
        // the frame opens from a letterbox to full bleed as the visitor arrives
        gsap.fromTo(
          q("[data-finale-frame]"),
          { clipPath: "inset(18% 8% 18% 8%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true },
          },
        );
        gsap.fromTo(
          q("[data-finale-img]"),
          { scale: 1.25 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="finale" ref={root} aria-labelledby="finale-title" className="relative h-[100svh] min-h-[620px] bg-navy text-warm">
      <div data-finale-frame className="absolute inset-0 overflow-hidden">
        <div data-finale-img className="absolute inset-0">
          <div className="drift absolute inset-0">
            <Image src={finale.src} alt={finale.alt} fill quality={80} sizes="(max-aspect-ratio: 5/3) 166svh, 100vw" className="object-cover object-[50%_60%]" />
          </div>
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,31,43,0.8)_0%,rgba(7,31,43,0.25)_45%,rgba(7,31,43,0.1)_100%)]"
        />
      </div>

      <div data-reveal="pen" data-start="top 30%" aria-hidden className="pointer-events-none absolute right-[8vw] top-[14vh] flex flex-col items-end text-sand md:right-[12vw] md:top-[12vh]">
        <Sun className="w-24 md:w-32" weight={2.2} />
        <Gulls className="mr-20 w-24 md:mr-28 md:w-32" weight={2.4} />
      </div>

      <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-end px-5 pb-[clamp(4rem,11vh,8rem)] sm:px-8 md:px-12">
        <Lines
          as="h2"
          id="finale-title"
          lines={["Your Next Escape", "Begins Here."]}
          className="font-display text-[clamp(3rem,9.5vw,9rem)] leading-[0.92] tracking-[-0.03em]"
        />
        <div data-reveal="fade" data-delay="0.3" className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:gap-14">
          <MagneticButton label="Discover Koh Kong" target="destinations" icon="right" />
          <p className="max-w-[36ch] text-warm/85">Islands, rivers and forest, a few hours from Phnom Penh and right on the Thai border.</p>
        </div>
      </div>
    </section>
  );
}
