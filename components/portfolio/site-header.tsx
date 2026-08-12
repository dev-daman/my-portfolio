import { ArrowUpRight } from "lucide-react"
import { Star } from "./accents"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-panel/20 bg-slate/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2 font-serif text-xl font-medium tracking-tight text-offwhite"
        >
          <Star className="h-4 w-4 text-mauve transition-transform duration-500 group-hover:rotate-90" />
          Daman Makri
        </a>

        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-8">
          <ul className="hidden items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-offwhite sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="border-b border-transparent pb-1 transition-colors hover:border-mauve hover:text-mauve"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border-2 border-mauve bg-mauve px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-offwhite transition-colors duration-300 hover:bg-transparent hover:text-mauve"
          >
            Get in touch
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>
      </div>
    </header>
  )
}
