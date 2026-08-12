import { ArrowRight } from "lucide-react"
import { GithubIcon } from "./brand-icons"
import { Star } from "./accents"

export function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-7xl px-4 pt-10 md:px-6 md:pt-16">
      {/* Layered outline-text texture behind the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-0 right-0 select-none overflow-hidden"
      >
        <span className="text-outline block whitespace-nowrap font-serif text-[7rem] font-bold leading-none opacity-[0.12] md:text-[14rem]">
          PORTFOLIO PORTFOLIO
        </span>
      </div>

      {/* Metadata strip */}
      <div className="relative flex flex-wrap items-center justify-between gap-y-2 border-2 border-panel/25 border-b-0 bg-slate px-5 py-3">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-panel/70">
          Software Engineer
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-panel/70">
          Portfolio — Vol. 01
        </span>
        <span className="hidden font-mono text-[0.7rem] uppercase tracking-[0.35em] text-panel/70 sm:inline">
          Est. {new Date().getFullYear()}
        </span>
      </div>

      {/* Main wireframe grid */}
      <div id="about" className="relative grid grid-cols-1 border-2 border-panel/25 bg-slate lg:grid-cols-12">
        {/* Headline block */}
        <div className="relative border-b-2 border-panel/25 p-6 md:p-10 lg:col-span-8 lg:border-b-0 lg:border-r-2">
          <Star className="absolute right-5 top-5 h-5 w-5 text-mauve" />
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-mauve">
            [ 001 ] — Introduction
          </p>
          <h1 className="mt-8 font-serif text-[3.25rem] font-light leading-[0.92] tracking-[-0.02em] text-offwhite text-balance md:text-[6.5rem]">
            I build robust software{" "}
            <span className="text-outline-mauve">&amp; scalable</span> systems.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 border-2 border-mauve bg-mauve px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-offwhite transition-colors duration-300 hover:bg-transparent hover:text-mauve"
            >
              View Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 border-2 border-panel/40 px-6 py-3 font-mono text-sm font-semibold uppercase tracking-widest text-offwhite transition-colors duration-300 hover:border-panel hover:bg-panel hover:text-charcoal"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Portrait block — charcoal accent panel with layered frame */}
        <div className="relative flex flex-col bg-charcoal lg:col-span-4">
          <div className="flex-1 p-3">
            <div className="h-full border-2 border-mauve/50 p-2">
              <img
                src="/dmn-profile.jpeg"
                alt="Portrait of Daman Makri"
                width={480}
                height={480}
                className="h-full max-h-[420px] w-full object-cover grayscale"
              />
            </div>
          </div>
          <div className="flex items-center justify-between border-t-2 border-panel/25 px-5 py-4">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-panel/70">
              Daman Makri
            </span>
            <span className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-mauve">
              <span className="h-1.5 w-1.5 rounded-full bg-mauve" />
              Available
            </span>
          </div>
        </div>
      </div>

      {/* Sub-statement band */}
      <div className="relative grid grid-cols-1 border-2 border-panel/25 border-t-0 bg-slate md:grid-cols-3">
        <p className="border-b-2 border-panel/25 p-6 font-sans text-base leading-relaxed text-offwhite/85 md:col-span-2 md:border-b-0 md:border-r-2">
          Software Engineer specializing in Web Development, Machine Learning, and
          Cybersecurity, with domain expertise in Bioscience and Bioengineering.
        </p>
        <div className="flex items-center gap-3 bg-panel p-6">
          <Star className="h-5 w-5 shrink-0 text-charcoal" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-charcoal">
            Web · ML · Security
          </span>
        </div>
      </div>
    </section>
  )
}
