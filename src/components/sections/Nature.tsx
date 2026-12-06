"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/motion";
import { setupReveals } from "@/lib/reveals";
import { nature, type NaturePanel } from "@/content/coast";
import { Lines } from "@/components/ui/Lines";
import { DoubleWave, Egret, Fish, Leaf, Wave } from "@/components/doodles/Doodles";

const DOODLE: Record<string, React.ReactNode> = {
  rainforest: <Leaf className="w-14 md:w-16" />,
  mangroves: <Egret className="mb-2 w-20 md:w-24" />,
  waterfalls: <DoubleWave className="w-24 md:w-28" />,
  rivers: <Wave className="w-28 md:w-36" />,
  wildlife: <Fish className="w-20 md:w-24" />,
};

export function Nature() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(MOTION_OK, () => {
        if (root.current) setupReveals(root.current);
        const panels = q("[data-panel]");

        panels.forEach((panel, i) => {
          // the photograph settles as its panel slides up into place
          gsap.fromTo(
            panel.querySelector("[data-panel-img]"),
            { scale: 1.22, yPercent: -6 },
            {
              scale: 1,
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true },
            },
          );

          // the word rises out of its mask once the panel has arrived
          gsap.fromTo(
            panel.querySelectorAll(".line-mask > span"),
            { yPercent: 115 },
            { yPercent: 0, duration: 1.4, stagger: 0.08, scrollTrigger: { trigger: panel, start: "top 35%", once: true } },
          );

          // the panel underneath recedes into shadow as the next one covers it
          const next = panels[i + 1];
          if (next) {
            gsap.to(panel.querySelector("[data-panel-inner]"), {
              scale: 0.94,
              ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
            });
            gsap.to(panel.querySelector("[data-panel-shade]"), {
              opacity: 0.7,
              ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
            });
          }
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="nature" ref={root} aria-labelledby="nature-title" className="relative bg-navy text-warm">
      <div className="mx-auto flex max-w-[1680px] flex-col gap-8 px-5 pb-[clamp(4rem,8vw,7rem)] pt-[clamp(5rem,10vw,9rem)] sm:px-8 md:flex-row md:items-end md:justify-between md:px-12">
        <Lines
          as="h2"
          id="nature-title"
          lines={["Nature", "in Motion."]}
          className="font-display text-[clamp(3.2rem,10vw,9.5rem)] leading-[0.9] tracking-[-0.03em]"
        />
        <p data-reveal="fade" className="max-w-[34ch] text-[clamp(1.05rem,1.25vw,1.2rem)] leading-[1.65] text-seafoam md:pb-4">
          Behind the beaches, the province is mostly wild: mountains, forest and water, still moving the way it
          always has.
        </p>
      </div>

      {nature.map((panel) => (
        <Panel key={panel.id} panel={panel} />
      ))}
    </section>
  );
}

function Panel({ panel }: { panel: NaturePanel }) {
  const split = panel.layout !== "full";
  const imageLeft = panel.layout === "split-left";

  return (
    <article
      data-panel
      aria-label={panel.word}
      className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden bg-navy"
    >
      <div data-panel-inner className={`relative h-full w-full origin-top ${split ? "bg-ocean md:grid md:grid-cols-2" : ""}`}>
        <div className={`${split ? `absolute inset-0 md:relative ${imageLeft ? "md:order-1" : "md:order-2"}` : "absolute inset-0"} overflow-hidden`}>
          <div data-panel-img className="absolute inset-0">
            <Image
              src={panel.photo.src}
              alt={panel.photo.alt}
              fill
              quality={70}
              sizes={split ? "(min-width: 768px) 50vw, (max-aspect-ratio: 3/4) 150svh, 100vw" : "(max-aspect-ratio: 4/3) 134svh, 100vw"}
              className="object-cover"
              style={panel.focus ? { objectPosition: panel.focus } : undefined}
            />
          </div>
          <div
            aria-hidden
            className={`absolute inset-0 ${
              split
                ? "bg-[linear-gradient(to_top,rgba(7,31,43,0.85),rgba(7,31,43,0.2)_60%)] md:bg-none"
                : "bg-[linear-gradient(to_top,rgba(7,31,43,0.88)_0%,rgba(7,31,43,0.3)_45%,rgba(7,31,43,0.05)_70%)]"
            }`}
          />
        </div>

        <div
          className={`relative flex h-full flex-col justify-end px-5 pb-[clamp(3rem,9vh,6rem)] sm:px-8 md:px-12 ${
            split ? `${imageLeft ? "md:order-2" : "md:order-1"} md:justify-center md:pb-0` : ""
          }`}
        >
          <div data-reveal="pen" data-start="top 40%" className="mb-6 text-sand md:absolute md:right-12 md:top-[16vh] md:mb-0 md:flex md:flex-col md:items-end">
            {DOODLE[panel.id]}
            <span className={`mt-2 inline-block font-hand text-[1.8rem] leading-none md:text-[2.1rem] ${split ? "" : "bg-navy/75 px-3 py-1.5"}`}>
              {panel.note}
            </span>
          </div>

          <h3
            className={`font-display leading-[0.86] tracking-[-0.035em] ${
              split ? "text-[clamp(3.4rem,9vw,9rem)]" : "text-[clamp(3.6rem,14vw,14rem)]"
            }`}
          >
            <span className="line-mask">
              <span>{panel.word}</span>
            </span>
          </h3>
          <p className="mt-6 max-w-[42ch] text-[clamp(1.02rem,1.3vw,1.25rem)] leading-[1.6] text-warm/90">{panel.line}</p>
        </div>

        {panel.inset && (
          <figure className="absolute bottom-[clamp(3rem,9vh,6rem)] right-12 hidden w-[19vw] max-w-[320px] lg:block">
            <div className="relative aspect-[3/2] overflow-hidden border border-sand/30">
              <Image src={panel.inset.src} alt={panel.inset.alt} fill sizes="20vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 font-hand text-[1.5rem] leading-none text-sand">{panel.inset.caption}</figcaption>
          </figure>
        )}
      </div>
      <div data-panel-shade aria-hidden className="pointer-events-none absolute inset-0 bg-navy opacity-0" />
    </article>
  );
}
