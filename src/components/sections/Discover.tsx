"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { setupReveals } from "@/lib/reveals";
import { discover } from "@/content/coast";
import { Lines } from "@/components/ui/Lines";
import { CurlArrow, Leaf, Wave } from "@/components/doodles/Doodles";

export function Discover() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (root.current) setupReveals(root.current);
      });
    },
    { scope: root },
  );

  return (
    <section
      id="discover"
      ref={root}
      aria-labelledby="discover-title"
      className="on-light relative overflow-hidden bg-warm pb-[clamp(5rem,10vw,9rem)] pt-[clamp(6rem,14vw,12rem)] text-ocean"
    >
      <div className="mx-auto max-w-[1680px] px-5 sm:px-8 md:px-12">
        <Lines
          as="h2"
          id="discover-title"
          lines={["Beyond the", <span key="h" className="md:pl-[18vw]">Horizon.</span>]}
          className="font-display text-[clamp(3.4rem,12.5vw,12rem)] leading-[0.88] tracking-[-0.03em]"
        />

        <div className="mt-[clamp(3rem,7vw,6.5rem)] grid grid-cols-12 gap-x-5 gap-y-14 md:gap-x-8">
          {/* Lead photograph */}
          <figure className="relative col-span-12 md:col-span-7">
            <div data-reveal="clip" className="relative aspect-[5/4] overflow-hidden bg-seafoam/40">
              <div data-parallax="0.06" className="absolute -inset-y-[8%] inset-x-0">
                <Image
                  src={discover.hills.src}
                  alt={discover.hills.alt}
                  fill
                  quality={80}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption
              data-reveal="pen"
              data-delay="0.6"
              className="pointer-events-none absolute -bottom-12 right-2 flex items-end gap-1 text-teal md:-top-16 md:bottom-auto md:right-6 md:flex-row-reverse md:items-start"
            >
              <CurlArrow className="w-14 -scale-x-100 md:mt-5 md:w-16 md:rotate-[100deg]" />
              <span className="font-hand text-[1.7rem] leading-none md:text-[2rem]">an island wrapped in lagoon</span>
            </figcaption>
          </figure>

          {/* Story column */}
          <div className="col-span-12 flex flex-col md:col-span-4 md:col-start-9 md:pt-[10vw]">
            <p data-reveal="fade" className="max-w-[38ch] text-[clamp(1.1rem,1.35vw,1.3rem)] leading-[1.65] text-ink">
              In Cambodia&rsquo;s far southwest, the Cardamom Mountains run all the way down to the Gulf of
              Thailand. Rainforest gives way to mangrove, mangrove to sand, and sand to clear green water.
            </p>

            <figure className="relative mt-12 w-[78%] self-end md:mt-16 md:w-full">
              <div data-reveal="clip" data-dir="left" className="relative aspect-[3/2] overflow-hidden bg-seafoam/40">
                <Image
                  src={discover.river.src}
                  alt={discover.river.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 78vw"
                  className="object-cover"
                />
              </div>
              <div data-reveal="pen" data-delay="0.4" className="pointer-events-none absolute -left-12 -top-14 text-teal">
                <Leaf className="w-12 -rotate-12" />
              </div>
            </figure>
          </div>

          {/* Second beat: text low left, wide photo right, overlapping upward */}
          <div className="col-span-12 md:col-span-4 md:col-start-2 md:self-start md:pt-[3vw]">
            <p data-reveal="fade" className="max-w-[36ch] text-[clamp(1.1rem,1.35vw,1.3rem)] leading-[1.65] text-ink">
              Offshore lies Koh Kong Island, the largest in the country. Inland, rivers fall through the hills
              on their way to the sea. In between: fishing villages on stilts, slow boats, and long, quiet
              afternoons.
            </p>
          </div>
          <figure className="relative col-span-12 md:col-span-6 md:col-start-7 md:mt-[3vw]">
            <div data-reveal="clip" data-dir="right" className="relative aspect-[3/2] overflow-hidden bg-seafoam/40">
              <div data-parallax="0.05" className="absolute -inset-y-[6%] inset-x-0">
                <Image
                  src={discover.boat.src}
                  alt={discover.boat.alt}
                  fill
                  sizes="(min-width: 768px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption
              data-reveal="pen"
              data-delay="0.5"
              className="pointer-events-none mt-3 flex items-start justify-end gap-2 text-teal"
            >
              <CurlArrow className="w-12 -scale-y-100 rotate-[150deg]" />
              <span className="mt-4 font-hand text-[1.7rem] leading-none md:text-[2rem]">slow boats, slower afternoons</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* The water begins: a drawn tideline that hands over to the ocean section */}
      <div
        data-reveal="pen"
        data-duration="2.2"
        data-start="top 95%"
        aria-hidden
        className="mx-auto mt-[clamp(4rem,9vw,8rem)] w-[min(92vw,1500px)] text-teal"
      >
        <Wave className="h-6 w-full md:h-9" weight={2} preserveAspectRatio="none" />
      </div>
    </section>
  );
}
