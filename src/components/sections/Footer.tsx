import { credits } from "@/content/coast";

export function Footer() {
  return (
    <footer className="bg-navy text-warm">
      <div className="mx-auto max-w-[1680px] px-5 pb-12 pt-20 sm:px-8 md:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-sand/15 pb-12 md:flex-row md:items-end">
          <p className="font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none tracking-[-0.02em]">Koh Kong</p>
          <p className="max-w-[44ch] text-sm leading-relaxed text-warm/70">
            A visual portfolio piece about the coast of Koh Kong province, Cambodia. Not a booking or travel
            service. Photographs are used under the licences listed below.
          </p>
        </div>

        <details className="group mt-10">
          <summary className="cursor-pointer list-none text-[0.75rem] uppercase tracking-[0.2em] text-sand marker:hidden">
            <span className="border-b border-sand/40 pb-0.5 group-open:border-sand">Photo credits</span>
          </summary>
          <ul className="mt-6 grid gap-x-10 gap-y-2 text-[0.8rem] leading-relaxed text-warm/65 sm:grid-cols-2 lg:grid-cols-3">
            {credits.map((c) => (
              <li key={c.file}>
                <a href={c.url} target="_blank" rel="noreferrer noopener" className="underline decoration-sand/30 hover:text-warm hover:decoration-sand">
                  {c.author}
                </a>{" "}
                / {c.source}, {c.license}. <span className="text-warm/45">{c.location}</span>
              </li>
            ))}
          </ul>
        </details>

        <p className="mt-12 text-[0.75rem] uppercase tracking-[0.2em] text-warm/45">Cambodia / Koh Kong · 11.6°N 103.0°E</p>
      </div>
    </footer>
  );
}
