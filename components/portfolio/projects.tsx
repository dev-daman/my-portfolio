import { ArrowUpRight } from "lucide-react"
import { Star } from "./accents"

const projects = [
  {
    index: "01",
    title: "Circular Economy Dashboard",
    role: "Full-Stack",
    desc: "A data-rich dashboard tracking resource reuse and material flows, with real-time metrics and a REST API backend.",
    tags: ["React", "Node.js", "REST API", "PostgreSQL"],
  },
  {
    index: "02",
    title: "Transcriptomics Data Pipeline",
    role: "Bioinformatics",
    desc: "End-to-end automated pipeline for processing high-volume RNA sequencing data, with ML-driven quality control and reporting.",
    tags: ["Python", "scikit-learn", "R", "CLI"],
  },
  {
    index: "03",
    title: "Secure Linux Provisioning",
    role: "Cybersecurity",
    desc: "Hardened, idempotent provisioning scripts automating secure server setup and compliance checks across fleets.",
    tags: ["Bash", "Ansible", "OpenSCAP", "DevOps"],
  },
  {
    index: "04",
    title: "High-Throughput Task Scheduler",
    role: "Systems",
    desc: "A performance-focused scheduler built on custom data structures for low-latency job orchestration at scale.",
    tags: ["C++", "Pure DSA", "Concurrency"],
  },
]

export function Projects() {
  return (
    <section id="work" className="mx-auto mt-20 max-w-7xl px-4 md:mt-28 md:px-6">
      {/* Section header */}
      <div className="flex items-end justify-between border-2 border-panel/25 border-b-0 bg-slate px-6 py-5">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-mauve">
            [ 003 ] — Selected Work
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light tracking-[-0.02em] text-offwhite md:text-6xl">
            Case Studies
          </h2>
        </div>
        <Star className="hidden h-6 w-6 text-mauve sm:block" />
      </div>

      {/* Case study briefs */}
      <div className="grid grid-cols-1 gap-px border-2 border-panel/25 bg-panel/25 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.index}
            className="group flex flex-col bg-charcoal p-7 transition-colors duration-300 hover:bg-slate md:p-9"
          >
            <div className="flex items-start justify-between border-b border-panel/20 pb-4">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-sm text-mauve">{project.index}</span>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-offwhite/60">
                  {project.role}
                </span>
              </div>
              <ArrowUpRight className="h-6 w-6 text-offwhite transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-mauve" />
            </div>

            <h3 className="mt-6 font-serif text-3xl font-light leading-[1.05] tracking-[-0.01em] text-offwhite text-balance md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-4 flex-1 font-sans text-sm leading-relaxed text-offwhite/70">
              {project.desc}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-panel/30 px-3 py-1 font-mono text-xs text-offwhite/80 transition-colors group-hover:border-mauve/60"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
