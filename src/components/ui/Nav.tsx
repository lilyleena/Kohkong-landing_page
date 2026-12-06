"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { scrollToId } from "@/lib/motion";

const LINKS = [
  { id: "discover", label: "Coast" },
  { id: "ocean", label: "Ocean" },
  { id: "destinations", label: "Places" },
  { id: "nature", label: "Wild" },
];

/**
 * Transparent over the hero; once the visitor leaves it the bar settles
 * into a solid navy strip, hides while scrolling down and returns on the way up.
 */
export function Nav() {
  const reduce = useReducedMotion();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.85);
      setHidden(y > last && y > window.innerHeight);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-110%" : 0 }}
      transition={reduce ? { duration: 0 } : { duration: hidden ? 0.5 : 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
        solid ? "bg-navy text-warm" : "bg-transparent text-warm"
      }`}
    >
      <nav
        aria-label="Sections"
        className="nav-intro mx-auto flex max-w-[1680px] items-center justify-between px-5 py-4 sm:px-8 md:px-12 md:py-5"
      >
        <a href="#top" onClick={go("top")} className="font-display text-2xl leading-none tracking-tight">
          Koh Kong
        </a>
        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className="group relative text-[0.8rem] uppercase tracking-[0.18em] text-warm/80 transition-colors hover:text-warm"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-sand transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#finale"
          onClick={go("finale")}
          className="border-b border-sand/70 pb-0.5 text-[0.8rem] uppercase tracking-[0.18em] transition-colors hover:border-sand hover:text-sand"
        >
          Plan the escape
        </a>
      </nav>
    </motion.header>
  );
}
