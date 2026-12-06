/**
 * Hand-drawn line doodles. Every stroke is a `.pen` path so GSAP can draw
 * it in; the group carries the boil filter so lines wobble like 2D animation.
 */
import type { SVGProps } from "react";

type DoodleProps = Omit<SVGProps<SVGSVGElement>, "stroke"> & {
  /** pen weight in viewBox units */
  weight?: number;
  boil?: boolean;
};

function Doodle({ viewBox, weight = 2.2, boil = true, children, className, ...rest }: DoodleProps) {
  return (
    <svg viewBox={viewBox} fill="none" aria-hidden focusable="false" className={className} {...rest}>
      <g filter={boil ? "url(#boil)" : undefined} strokeWidth={weight}>
        {children}
      </g>
    </svg>
  );
}

const SUN_RAYS = [
  "M79 50 C83 49 86 50 90 49",
  "M71 29 C74 26 76 24 79 21",
  "M50 21 C51 17 50 14 51 10",
  "M29 29 C26 26 24 24 21 21",
  "M21 50 C17 51 14 50 10 51",
  "M29 71 C26 74 24 76 21 79",
  "M50 79 C49 83 50 86 49 90",
  "M71 71 C74 74 76 76 79 79",
];

export function Sun({ face = false, ...p }: DoodleProps & { face?: boolean }) {
  return (
    <Doodle viewBox="0 0 100 100" {...p}>
      <path className="pen" d="M51 31 C62 31 70 40 69 51 C68 62 59 70 48 69 C37 68 30 58 31 48 C32 38 41 31 53 33" />
      {SUN_RAYS.map((d) => (
        <path key={d} className="pen" d={d} />
      ))}
      {face && (
        <>
          <path className="pen" d="M40 47 C42 50 45 50 47 47" />
          <path className="pen" d="M54 47 C56 50 59 50 61 47" />
          <path className="pen" d="M44 57 C48 61 54 61 57 56" />
        </>
      )}
    </Doodle>
  );
}

export function Gulls(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 120 60" {...p}>
      <g className="flap">
        <path className="pen" d="M8 30 C14 21 21 21 26 29 C31 21 38 20 45 28" />
      </g>
      <g className="flap" style={{ animationDelay: "-0.35s" }}>
        <path className="pen" d="M62 14 C66 8 71 8 74 13 C77 8 82 7 86 12" />
      </g>
      <g className="flap" style={{ animationDelay: "-0.6s" }}>
        <path className="pen" d="M84 40 C87 36 90 36 92 39 C94 36 97 35 100 38" />
      </g>
    </Doodle>
  );
}

export function Wave(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 244 28" {...p}>
      <path className="pen" d="M3 15 C22 3 42 3 62 14 C82 25 102 25 122 14 C142 3 162 3 182 14 C202 25 222 25 241 12" />
    </Doodle>
  );
}

export function DoubleWave(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 160 40" {...p}>
      <path className="pen" d="M3 14 C15 5 27 5 39 13 C51 21 63 21 75 13 C87 5 99 5 111 13 C123 21 135 21 157 10" />
      <path className="pen" d="M22 30 C32 24 42 24 52 29 C62 34 72 34 82 29 C92 24 102 24 120 30" />
    </Doodle>
  );
}

export function CurlArrow(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 80 64" {...p}>
      <path className="pen" d="M4 6 C28 3 50 16 47 34 C45 46 30 46 33 35 C36 23 58 29 68 52" />
      <path className="pen" d="M58 47 C62 49 65 51 69 54 C70 50 71 46 72 41" />
    </Doodle>
  );
}

export function ScrollArrow(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 30 70" {...p}>
      <path className="pen" d="M15 3 C9 14 21 22 15 33 C9 44 21 52 15 64" />
      <path className="pen" d="M7 55 C10 59 12 62 15 65 C17 61 20 58 23 55" />
    </Doodle>
  );
}

export function Boat(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 112 40" {...p}>
      <path className="pen" d="M5 23 C28 33 70 33 96 19 C88 22 40 24 7 20" />
      <path className="pen" d="M30 21 L32 9 C44 8 56 8 66 9 L68 20" />
      <path className="pen" d="M25 9 C40 7 58 7 73 9" />
      <path className="pen" d="M95 19 C99 16 103 13 108 10" />
    </Doodle>
  );
}

export function Sparkle(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 40 40" {...p}>
      <path className="pen" d="M20 4 C20 9 20 12 20 16" />
      <path className="pen" d="M33 12 C30 14 28 16 25 18" />
      <path className="pen" d="M36 27 C32 27 29 26 25 25" />
    </Doodle>
  );
}

export function Egret(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 90 110" {...p}>
      {/* neck and head */}
      <path className="pen" d="M44 52 C36 44 34 34 41 26 C46 20 52 22 52 28" />
      <path className="pen" d="M51 25 C58 26 66 27 74 30" />
      {/* body */}
      <path className="pen" d="M44 52 C52 46 66 48 72 56 C64 64 50 64 42 58 C40 56 41 53 44 52" />
      {/* legs */}
      <path className="pen" d="M52 62 C51 76 50 88 49 102" />
      <path className="pen" d="M58 62 C59 76 60 88 61 102" />
      {/* water */}
      <path className="pen" d="M30 102 C40 98 48 106 58 102 C66 98 74 104 82 101" />
    </Doodle>
  );
}

export function Fish(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 70 34" {...p}>
      <path className="pen" d="M6 17 C16 5 38 4 50 17 C38 29 16 29 6 17" />
      <path className="pen" d="M50 17 C56 11 60 8 66 6 C63 13 63 21 66 28 C60 26 56 23 50 17" />
      <path className="pen" d="M17 14 C17 15 17 15 17 16" />
    </Doodle>
  );
}

export function Leaf(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 60 90" {...p}>
      <path className="pen" d="M30 86 C29 60 30 30 32 6" />
      <path className="pen" d="M31 24 C20 20 12 12 9 4 C18 6 26 12 31 22" />
      <path className="pen" d="M31 40 C42 34 50 26 54 16 C44 18 36 26 31 36" />
      <path className="pen" d="M30 58 C18 54 10 46 6 36 C16 38 26 46 30 56" />
      <path className="pen" d="M30 72 C40 68 48 60 52 50 C42 52 34 60 30 70" />
    </Doodle>
  );
}

export function Underline(p: DoodleProps) {
  return (
    <Doodle viewBox="0 0 200 16" {...p}>
      <path className="pen" d="M3 10 C50 5 110 4 197 7 C150 9 90 11 40 13" />
    </Doodle>
  );
}
