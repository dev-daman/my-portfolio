import { Mail, ArrowUpRight } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./brand-icons"
import { Star } from "./accents"

const links = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/dev-daman" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/in/daman-makri-181ab1356/" },
  { icon: Mail, label: "Email", href: "dev.damanlang@gmail.com" },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto mt-20 max-w-7xl px-4 pb-16 md:mt-28 md:px-6">
      <div className="border-2 border-panel/25 bg-charcoal">
        <div className="relative p-8 md:p-14">
          <Star className="absolute right-8 top-8 h-6 w-6 text-mauve" />
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-mauve">
            [ 004 ] — Get in Touch
          </p>
          <h2 className="mt-8 max-w-3xl font-serif text-5xl font-light leading-[0.95] tracking-[-0.02em] text-offwhite text-balance md:text-8xl">
            Got something in mind? Let&apos;s build it.
          </h2>
          <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-offwhite/70">
            Open to engineering roles and collaborations across web, ML, and security.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border-t-2 border-panel/25 bg-panel/25 sm:grid-cols-3">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center justify-between bg-charcoal px-6 py-6 transition-colors duration-300 hover:bg-mauve"
              >
                <span className="flex items-center gap-3 font-mono text-sm font-semibold uppercase tracking-widest text-offwhite transition-colors">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </span>
                <ArrowUpRight className="h-5 w-5 text-offwhite/50 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-offwhite" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-panel/25">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-offwhite/50 md:flex-row md:items-center md:px-6">
        <span>© {new Date().getFullYear()} Your Name</span>
        <span>Built with React &amp; Tailwind CSS</span>
      </div>
    </footer>
  )
}
