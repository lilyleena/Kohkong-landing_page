"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger, primePens, MOTION_OK, REDUCED } from "@/lib/motion";
import { setupReveals } from "@/lib/reveals";
import { ocean } from "@/content/coast";
import { Lines } from "@/components/ui/Lines";
import { Boat, Fish, Sparkle } from "@/components/doodles/Doodles";
import { LoopVideo } from "@/components/ui/LoopVideo";

const HEIGHT: Record<(typeof ocean)[number]["size"], string> = {
  xl: "min(60vh, 560px)",
  lg: "min(52vh, 480px)",
  md: "min(44vh, 400px)",
  sm: "min(36vh, 330px)",
};

/** A long, lazy wake in real pixels so the pen keeps an even line weight. */
function wakePath(width: number, period = 240) {
  let d = "M0 52";
  for (let x = 0, i = 0; x < width; x += period, i++) {
    const y = i % 2 === 0 ? 30 : 74;
    d += ` C${x + period / 3} ${y} ${x + (2 * period) / 3} ${y} ${x + period} 52`;
  }
  return d;
}

export function Ocean() {
  const root = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(MOTION_OK, () => {
        if (root.current) setupReveals(root.current);
      });

      /** Fit the wake to the strip in real pixels so the pen keeps an even weight. */
      const layWake = () => {
        const wakeSvg = q("[data-wake]")[0] as unknown as SVGSVGElement;
        const wake = wakeSvg.querySelector("path")!;
        const w = Math.round(wakeSvg.getBoundingClientRect().width) || track.current!.scrollWidth;
        wakeSvg.setAttribute("viewBox", `0 0 ${w} 100`);
        wake.setAttribute("d", wakePath(w));
        return wake;
      };

      // Reduced motion: the wake is already drawn and the boat rests at its far end.
      mm.add(`${REDUCED} and (min-width: 768px)`, () => {
        const wake = layWake();
        gsap.set(q("[data-boat]"), {
          motionPath: { path: wake, align: wake, alignOrigin: [0.82, 0.9], start: 0.94, end: 0.94 },
        });
      });

      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const t = track.current!;
        gsap.set(scroller.current, { overflow: "visible" });
        const distance = () => t.scrollWidth - window.innerWidth;

        const move = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-ocean-pin]")[0],
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // The wake is drawn behind the boat as the coast slides past.
        const wake = layWake();
        primePens(q("[data-wake]")[0]);
        const sync = {
          trigger: q("[data-ocean-pin]")[0],
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 1,
          invalidateOnRefresh: true,
        };
        gsap.to(wake, { strokeDashoffset: 0, ease: "none", scrollTrigger: sync });
        gsap.to(q("[data-boat]"), {
          ease: "none",
          motionPath: { path: wake, align: wake, alignOrigin: [0.82, 0.9] },
          scrollTrigger: sync,
        });

        // Each frame drifts inside its window and grows to full size as it arrives.
        q("[data-ocean-item]").forEach((item) => {
          const img = item.querySelector("[data-ocean-img]");
          gsap.fromTo(
            img,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: { trigger: item, containerAnimation: move, start: "left right", end: "right left", scrub: true },
            },
          );
          gsap.fromTo(
            item.querySelector("[data-ocean-frame]"),
            { scale: 0.86, clipPath: "inset(12% 0% 12% 0%)" },
            {
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: item, containerAnimation: move, start: "left 100%", end: "left 45%", scrub: true },
            },
          );
        });

        ScrollTrigger.refresh();
      });
    },
    { scope: root },
  );

  return (
    <section id="ocean" ref={root} aria-labelledby="ocean-title" className="relative bg-ocean text-warm">
      <div data-ocean-pin className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 md:h-[100svh] md:py-0">
        <div ref={scroller} className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:h-full">
          <div
            ref={track}
            className="relative flex w-max snap-x snap-mandatory items-center gap-[6vw] px-5 sm:px-8 md:h-full md:snap-none md:gap-[4.5vw] md:pl-12 md:pr-[14vw]"
          >
            {/* Intro panel */}
            <div className="flex w-[82vw] shrink-0 snap-start flex-col justify-center md:w-[36vw] md:pr-[2vw]">
              <Lines
                as="h2"
                id="ocean-title"
                lines={["Into the", "Blue."]}
                className="font-display text-[clamp(3.2rem,8.5vw,8.5rem)] leading-[0.9] tracking-[-0.03em]"
              />
              <p data-reveal="fade" className="mt-8 max-w-[34ch] text-[clamp(1.05rem,1.25vw,1.2rem)] leading-[1.65] text-seafoam">
                Shallow bays the colour of glass, wooden piers, boats heading out at first light. Let the coast
                drift past.
              </p>
              <div data-reveal="pen" data-delay="0.5" className="mt-10 flex items-center gap-3 text-sand">
                <span className="font-hand text-3xl leading-none">
                  <span className="md:hidden">swipe along</span>
                  <span className="motion-only hidden md:inline">keep scrolling, we&rsquo;re sailing</span>
                  <span className="reduced-only hidden">scroll sideways along the coast</span>
                </span>
                <Fish className="w-14" />
              </div>
            </div>

            {ocean.map((item, i) => (
              <figure
                key={item.src}
                data-ocean-item
                className="relative shrink-0 snap-center"
                style={{ transform: `translateY(${item.offset}vh)` }}
              >
                <div
                  data-ocean-frame
                  className="relative overflow-hidden bg-teal/40"
                  style={{ height: HEIGHT[item.size], aspectRatio: `${item.width} / ${item.height}`, maxWidth: "86vw" }}
                  data-cursor="Drift"
                >
                  <div data-ocean-img className="absolute inset-y-0 -inset-x-[9%]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      quality={70}
                      sizes="(min-width: 768px) 55vw, 86vw"
                      className="object-cover"
                    />
                    {item.video && (
                      <LoopVideo
                        src={item.video.src}
                        poster={item.video.poster}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
                <figcaption className="mt-4 flex items-center gap-2 text-sand">
                  {item.video ? (
                    <span aria-hidden className="mr-1 inline-block size-2 rounded-full bg-sand/80 motion-safe:animate-pulse" />
                  ) : (
                    i % 2 === 0 && <Sparkle className="w-6" boil={false} />
                  )}
                  <span className="font-hand text-[1.65rem] leading-none">{item.note}</span>
                </figcaption>
              </figure>
            ))}

            {/* Closing beat of the strip */}
            <div className="flex w-[70vw] shrink-0 snap-center flex-col justify-center md:w-[26vw]">
              <p className="font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.02] tracking-[-0.02em]">
                Salt on your skin by noon.
              </p>
              <p className="mt-5 max-w-[28ch] text-seafoam">Further along the coast, five places worth the boat ride.</p>
            </div>

            {/* Wake and boat ride along the bottom of the strip (desktop) */}
            <svg
              data-wake
              aria-hidden
              viewBox="0 0 2000 100"
              className="pointer-events-none absolute bottom-[3vh] left-0 hidden h-[100px] w-full text-seafoam md:block"
            >
              <path className="pen" d={wakePath(2000)} strokeWidth={2} />
            </svg>
            <div data-boat aria-hidden className="pointer-events-none absolute left-0 top-0 hidden text-sand md:block">
              <Boat className="w-24" weight={2.4} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
