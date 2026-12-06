"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, primePens, MOTION_OK, REDUCED } from "@/lib/motion";
import { hero } from "@/content/coast";
import { Sun, Gulls, Wave, ScrollArrow } from "@/components/doodles/Doodles";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LoopVideo } from "@/components/ui/LoopVideo";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(MOTION_OK, () => {
        const pens = primePens(root.current, "[data-hero-pen] .pen");
        const intro = q("[data-intro]");
        gsap.set(intro, { visibility: "visible" });

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(q("[data-hero-photo]"), { scale: 1.35, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 3.2 }, 0)
          .fromTo(q("[data-hero-line]"), { yPercent: 118, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.8, stagger: 0.14 }, 0.55)
          .to(pens, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.05 }, 1.2)
          .fromTo(q("[data-hero-sub]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.4, stagger: 0.12 }, 1.35)
          .fromTo(q("[data-hero-meta]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, stagger: 0.1 }, 1.8);

        // Leaving the hero: photo sinks slower than the page, copy lifts away, light dims.
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          })
          .to(q("[data-hero-media]"), { yPercent: 22, scale: 1.08, ease: "none" }, 0)
          .to(q("[data-hero-copy]"), { yPercent: -30, autoAlpha: 0, ease: "none" }, 0)
          .to(q("[data-hero-shade]"), { opacity: 0.75, ease: "none" }, 0);
      });

      mm.add(REDUCED, () => {
        gsap.set(q("[data-intro]"), { visibility: "visible" });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-navy text-warm"
    >
      <div data-hero-media className="absolute inset-0 -z-10 will-change-transform">
        <div data-hero-photo data-intro className="absolute inset-0">
          <div className="drift absolute inset-0">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              preload
              quality={80}
              sizes="(max-aspect-ratio: 16/9) 178svh, 100vw"
              className="object-cover object-[82%_45%]"
            />
            <LoopVideo
              src={hero.video.src}
              srcLarge={hero.video.srcLarge}
              poster={hero.video.poster}
              className="absolute inset-0 h-full w-full object-cover object-[82%_45%]"
            />
          </div>
        </div>
      </div>

      {/* Legibility: a low horizon of shade under the type, plus a scroll-driven dim */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(7,31,43,0.82)_0%,rgba(7,31,43,0.35)_38%,rgba(7,31,43,0)_62%),linear-gradient(to_bottom,rgba(7,31,43,0.45),rgba(7,31,43,0)_22%)]"
      />
      <div data-hero-shade aria-hidden className="absolute inset-0 -z-10 bg-navy opacity-0" />

      {/* Doodles: sun and gulls drawn over the sky */}
      <div data-hero-pen className="pointer-events-none absolute right-[6vw] top-[14vh] text-sand [filter:drop-shadow(0_1px_1px_rgba(7,31,43,0.55))_drop-shadow(0_0_10px_rgba(7,31,43,0.45))] md:right-[10vw] md:top-[11vh]">
        <Sun className="w-20 md:w-28" weight={2.4} />
        <Gulls className="-ml-24 mt-2 w-24 md:-ml-40 md:w-36" weight={2.6} />
      </div>

      <div
        data-hero-copy
        className="mx-auto flex h-full max-w-[1680px] flex-col justify-end px-5 pb-[clamp(5.5rem,13vh,9rem)] sm:px-8 md:px-12"
      >
        <h1
          id="hero-title"
          className="font-display text-[clamp(3.1rem,10.4vw,9.75rem)] leading-[0.92] tracking-[-0.025em]"
        >
          <span className="line-mask">
            <span data-hero-line data-intro>
              Where the Ocean
            </span>
          </span>
          <span className="line-mask">
            <span data-hero-line data-intro className="relative inline-block">
              Meets the{" "}
              <span className="relative inline-block">
                Wild.
                <span data-hero-pen className="pointer-events-none absolute -bottom-[0.12em] left-0 w-full text-seafoam">
                  <Wave className="w-full" weight={3.2} preserveAspectRatio="none" />
                </span>
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p
            data-hero-sub
            data-intro
            className="max-w-[30ch] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-warm/90"
          >
            Discover the untouched beauty of Cambodia&rsquo;s southern coast.
          </p>
          <div data-hero-sub data-intro>
            <MagneticButton label="Explore the Coast" target="discover" />
          </div>
        </div>
      </div>

      {/* Location line and scroll cue */}
      <p
        data-hero-meta
        data-intro
        className="absolute bottom-6 left-5 text-[0.72rem] uppercase tracking-[0.22em] text-warm/80 tabular-nums sm:left-8 md:bottom-8 md:left-auto md:right-12"
      >
        Cambodia / Koh Kong
        <span className="ml-3 hidden text-warm/60 sm:inline">11.6°N 103.0°E</span>
      </p>
      <div
        data-hero-meta
        data-intro
        aria-hidden
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-sand md:flex"
      >
        <span className="font-hand text-2xl leading-none">scroll</span>
        <ScrollArrow className="bob mt-1 h-10 w-5" weight={2.4} boil={false} />
      </div>
    </section>
  );
}
