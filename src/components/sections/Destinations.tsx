"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, Plus } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from "@/lib/motion";
import { setupReveals } from "@/lib/reveals";
import { destinations, type Destination } from "@/content/coast";
import { Lines } from "@/components/ui/Lines";
import { CoastMap } from "@/components/doodles/CoastMap";
import { Sparkle } from "@/components/doodles/Doodles";

/** Cumulative length fractions of the straight route between pins. */
function routeStops(places: Destination[]) {
  const seg = places.slice(1).map((p, i) => Math.hypot(p.pin.x - places[i].pin.x, p.pin.y - places[i].pin.y));
  const total = seg.reduce((a, b) => a + b, 0);
  const stops = [0];
  seg.forEach((s) => stops.push(stops[stops.length - 1] + s / total));
  return stops;
}

export function Destinations() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const stops = routeStops(destinations);
      const reveal = q("[data-route-reveal]")[0] as unknown as SVGPathElement | undefined;

      // Active place follows whichever article crosses the middle of the screen.
      q("[data-place]").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      mm.add(MOTION_OK, () => {
        if (root.current) setupReveals(root.current);
        const pens = q("[data-map-pen]");
        pens.forEach((p) => {
          p.setAttribute("pathLength", "1");
        });
        gsap.fromTo(
          pens,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 2.4,
            ease: "power2.inOut",
            stagger: 0.12,
            scrollTrigger: { trigger: q("[data-map]")[0], start: "top 75%", once: true },
          },
        );

        // The dashed route is uncovered pin to pin as the list scrolls.
        if (reveal) {
          reveal.setAttribute("pathLength", "1");
          gsap.set(reveal, { strokeDasharray: 1, strokeDashoffset: 1 });
          ScrollTrigger.create({
            trigger: q("[data-place-list]")[0],
            start: "top 55%",
            end: "bottom 55%",
            scrub: true,
            onUpdate: (self) => {
              const f = self.progress * (stops.length - 1);
              const i = Math.min(Math.floor(f), stops.length - 2);
              const t = f - i;
              const frac = stops[i] + (stops[i + 1] - stops[i]) * t;
              gsap.set(reveal, { strokeDashoffset: 1 - frac });
            },
          });
        }
      });
    },
    { scope: root },
  );

  const route = destinations.map((p, i) => `${i === 0 ? "M" : "L"}${p.pin.x} ${p.pin.y}`).join(" ");

  return (
    <section id="destinations" ref={root} aria-labelledby="dest-title" className="relative bg-navy text-warm">
      <div className="mx-auto max-w-[1680px] px-5 pt-[clamp(6rem,12vw,11rem)] sm:px-8 md:px-12">
        <div className="grid grid-cols-12 items-end gap-x-8 gap-y-6">
          <Lines
            as="h2"
            id="dest-title"
            lines={["Along the", "Coast."]}
            className="col-span-12 font-display text-[clamp(3.2rem,10vw,9.5rem)] leading-[0.9] tracking-[-0.03em] md:col-span-8"
          />
          <p data-reveal="fade" className="col-span-12 max-w-[32ch] text-[clamp(1.05rem,1.25vw,1.2rem)] leading-[1.65] text-seafoam md:col-span-4 md:pb-4">
            Five places, one coastline, from the estuary at Koh Kong town to the islands of the far south. Follow
            the line.
          </p>
        </div>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-12 gap-x-8 md:mt-0">
          {/* Map: sticky companion on wide screens, a plate above the list on small ones */}
          <div className="col-span-12 md:col-span-5">
            <div data-map className="relative mx-auto aspect-[600/680] w-full max-w-[520px] md:sticky md:top-0 md:flex md:h-[100svh] md:max-w-none md:aspect-auto md:items-center">
              <div className="relative aspect-[600/680] w-full max-h-[82svh]">
                <CoastMap places={destinations} active={active} />
                {/* solid mask stroke that uncovers the dashed route */}
                <svg viewBox="0 0 600 680" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
                  <defs>
                    <mask id="route-mask" maskUnits="userSpaceOnUse">
                      <path data-route-reveal d={route} fill="none" stroke="white" strokeWidth={10} strokeLinecap="round" />
                    </mask>
                  </defs>
                  <path
                    d={route}
                    mask="url(#route-mask)"
                    fill="none"
                    stroke="var(--color-sand)"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeDasharray="1 10"
                  />
                </svg>
              </div>
            </div>
          </div>

          <ol data-place-list className="col-span-12 md:col-span-7 md:col-start-6">
            {destinations.map((d, i) => (
              <Place key={d.id} place={d} index={i} active={i === active} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Place({ place, index, active }: { place: Destination; index: number; active: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const detailsId = useId();
  const wide = index % 2 === 0;

  return (
    <li
      data-place
      aria-current={active ? "location" : undefined}
      className="flex min-h-[80svh] flex-col justify-center border-t border-sand/15 py-[clamp(3.5rem,9vh,6rem)] first:border-t-0"
    >
      <figure className={`relative ${wide ? "w-full" : "w-[88%] self-end"}`}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailsId}
          data-cursor={open ? "Close" : "Explore"}
          className="block w-full text-left"
        >
          <span className="sr-only">{open ? `Hide details for ${place.name}` : `Explore ${place.name}`}</span>
          <div
            data-reveal="clip"
            data-dir={wide ? "up" : "right"}
            className={`relative overflow-hidden bg-ocean ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`}
          >
            <div data-parallax="0.05" className="absolute -inset-y-[7%] inset-x-0">
              <Image
                src={place.photo.src}
                alt={place.photo.alt}
                fill
                quality={70}
                sizes="(min-width: 768px) 52vw, 100vw"
                className={`object-cover transition-transform duration-[1.6s] ease-[var(--ease-expo)] ${open ? "scale-[1.06]" : "scale-100"}`}
              />
            </div>
          </div>
        </button>
        <figcaption
          data-reveal="pen"
          data-delay="0.7"
          className={`pointer-events-none absolute -bottom-5 flex items-center gap-1.5 bg-navy px-3 py-1 text-sand ${wide ? "right-4" : "left-4"}`}
        >
          <Sparkle className="w-6" />
          <span className="font-hand text-[1.6rem] leading-none">{place.note}</span>
        </figcaption>
      </figure>

      <div className="mt-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h3 className="font-display text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.95] tracking-[-0.02em]">
            {place.name}
            {place.alias && (
              <span className="ml-3 align-middle font-hand text-[0.5em] tracking-normal text-sand">({place.alias})</span>
            )}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-snug text-seafoam">
            <MapPin className="mr-1.5 inline size-4 -translate-y-px align-middle" strokeWidth={1.6} aria-hidden />
            {place.locator} <span className="text-seafoam/60">· pin {index + 1} on the map</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailsId}
          className="group inline-flex items-center gap-3 self-start border-b border-sand/50 pb-1 text-[0.8rem] uppercase tracking-[0.18em] text-sand transition-colors hover:border-sand md:self-end"
        >
          {open ? "Close" : "Explore"}
          <Plus
            className={`size-4 transition-transform duration-500 ${open ? "rotate-45" : "group-hover:rotate-90"}`}
            strokeWidth={1.6}
            aria-hidden
          />
        </button>
      </div>

      <p className="mt-6 max-w-[48ch] text-[clamp(1.02rem,1.2vw,1.15rem)] leading-[1.7] text-warm/85">{place.description}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={detailsId}
            key="details"
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <dl className="mt-8 grid gap-6 border-t border-sand/20 pt-6 sm:grid-cols-2">
              {place.details.map((d) => (
                <div key={d.label}>
                  <dt className="font-hand text-[1.7rem] leading-none text-sand">{d.label}</dt>
                  <dd className="mt-2 max-w-[34ch] leading-[1.65] text-warm/80">{d.text}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
