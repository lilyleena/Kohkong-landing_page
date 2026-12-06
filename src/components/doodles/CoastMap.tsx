import type { Destination } from "@/content/coast";

/**
 * A hand-drawn, not-to-scale sketch of the Koh Kong coast:
 * Thai border to the north, Koh Kong town at the estuary, Koh Kong Island
 * offshore, the Tatai River inland, the Botum Sakor coast and Koh Sdach to the south.
 */
export const COAST =
  "M44 0 C58 40 80 84 104 110 C122 134 150 168 182 206 C204 240 202 292 214 344 C230 398 266 432 300 468 C342 512 398 548 466 574 C516 590 560 596 600 606";
const LAND = `${COAST} L600 0 Z`;
const ISLAND =
  "M152 228 C170 224 182 246 180 276 C178 306 176 334 168 358 C160 374 146 368 142 348 C138 320 136 290 138 262 C140 242 144 230 152 228";
const SDACH = "M476 616 C486 608 500 610 504 620 C506 630 494 636 484 632 C476 628 472 622 476 616";
const ISLETS = ["M520 640 C526 636 532 640 530 646 C526 650 518 648 520 640", "M452 640 C458 638 462 642 458 646 C454 648 450 644 452 640"];
const TATAI_RIVER = "M372 86 C344 104 318 126 300 150 C282 174 262 190 236 204 C220 212 206 216 192 216";
const ESTUARY = "M176 30 C160 58 136 86 108 110";
const BORDER = "M44 0 C60 14 76 22 96 30 C120 38 150 34 176 30 C210 24 250 30 290 20";

export function CoastMap({ places, active }: { places: Destination[]; active: number }) {
  return (
    <svg viewBox="0 0 600 680" role="img" aria-label="Sketch map of the Koh Kong coast showing the five places" className="h-full w-full">
      <defs>
        <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="currentColor" strokeWidth="1" opacity="0.18" />
        </pattern>
      </defs>
      <g filter="url(#boil)" className="text-sand">
        {/* land: hatched like a pen drawing */}
        <path d={LAND} fill="url(#hatch)" />
        <path data-map-pen className="pen" d={COAST} strokeWidth={2.2} />
        <path data-map-pen className="pen" d={ISLAND} strokeWidth={2} fill="url(#hatch)" />
        <path data-map-pen className="pen" d={SDACH} strokeWidth={2} />
        {ISLETS.map((d) => (
          <path key={d} data-map-pen className="pen" d={d} strokeWidth={1.6} />
        ))}
        <path data-map-pen className="pen text-seafoam" d={TATAI_RIVER} strokeWidth={1.8} />
        <path data-map-pen className="pen text-seafoam" d={ESTUARY} strokeWidth={1.8} />
        <path d={BORDER} className="pen" strokeWidth={1.2} strokeDasharray="2 9" opacity={0.6} />

        {/* sea swells */}
        <path data-map-pen className="pen text-seafoam" d="M40 430 C52 422 64 422 76 430 C88 438 100 438 112 430" strokeWidth={1.4} opacity={0.7} />
        <path data-map-pen className="pen text-seafoam" d="M260 600 C272 592 284 592 296 600 C308 608 320 608 332 600" strokeWidth={1.4} opacity={0.7} />

        <rect x="99" y="104" width="7" height="7" className="fill-sand" stroke="none" />
        {/* compass */}
        <g transform="translate(540 70)">
          <path className="pen" d="M0 -26 L0 22" strokeWidth={1.6} />
          <path className="pen" d="M-7 -14 L0 -27 L7 -14" strokeWidth={1.6} />
        </g>
      </g>

      {/* labels in pen-hand */}
      <g className="fill-sand font-hand" fontSize="22">
        <text x="550" y="40" textAnchor="middle" fontSize="24">N</text>
        <text x="190" y="20" opacity="0.7">Thailand</text>
        <text x="128" y="98" opacity="0.9">Koh Kong town</text>
        <text x="20" y="520" opacity="0.6">Gulf of Thailand</text>
        <text x="370" y="400" opacity="0.6">Botum Sakor</text>
        <text x="330" y="70" opacity="0.6">Cardamom foothills</text>
        <text x="420" y="664" opacity="0.5" fontSize="18">(not to scale)</text>
      </g>


      {places.map((p, i) => {
        const on = i === active;
        const past = i < active;
        return (
          <g key={p.id} transform={`translate(${p.pin.x} ${p.pin.y})`}>
            <circle
              r={on ? 18 : 0}
              className="fill-none stroke-sand transition-all duration-700"
              strokeWidth={1.2}
              opacity={on ? 0.8 : 0}
            />
            <circle
              r={on ? 7 : 5}
              className={`transition-all duration-500 ${on ? "fill-sand" : past ? "fill-seafoam" : "fill-navy stroke-sand"}`}
              strokeWidth={1.6}
            />
            <text
              x={p.pin.label === "left" ? -14 : 14}
              y={p.pin.label === "left" ? -12 : 7}
              textAnchor={p.pin.label === "left" ? "end" : "start"}
              className={`font-hand transition-opacity duration-500 ${on ? "fill-warm" : "fill-sand"}`}
              opacity={on ? 1 : 0.55}
              fontSize={on ? 30 : 22}
            >
              {p.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
