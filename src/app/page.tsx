import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { BoilFilter } from "@/components/doodles/BoilFilter";
import { Cursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/ui/Nav";
import { Hero } from "@/components/sections/Hero";
import { Discover } from "@/components/sections/Discover";
import { Ocean } from "@/components/sections/Ocean";
import { Destinations } from "@/components/sections/Destinations";
import { Nature } from "@/components/sections/Nature";
import { Finale } from "@/components/sections/Finale";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <BoilFilter />
      <Cursor />
      <a
        href="#discover"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-warm focus:px-4 focus:py-2 focus:text-ocean"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Discover />
        <Ocean />
        <Destinations />
        <Nature />
        <Finale />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
