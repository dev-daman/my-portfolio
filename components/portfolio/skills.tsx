import { Globe, Binary, BrainCircuit, ShieldCheck, Dna } from "lucide-react"
import { Star } from "./accents"

const skills = [
  {
    icon: Globe,
    title: "Web Development & Systems Architecture",
    desc: "End-to-end applications, APIs, and infrastructure designed for scale and maintainability.",
  },
  {
    icon: Binary,
    title: "Data Structures & Algorithms",
    desc: "Rigorous algorithmic problem solving and performance-first engineering.",
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & Python",
    desc: "Model development, data pipelines, and applied ML across research workloads.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Secure provisioning, threat modeling, and hardening of Linux systems.",
  },
  {
    icon: Dna,
    title: "Bioinformatics & Data Analysis",
    desc: "Transcriptomics, statistical analysis, and high-throughput biological data.",
  },
]

export function Skills() {
  return (
    <section id="skills" className="mx-auto mt-20 max-w-7xl px-4 md:mt-28 md:px-6">
      {/* Section header */}
      <div className="flex items-end justify-between border-2 border-panel/25 border-b-0 bg-slate px-6 py-5">
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.35em] text-mauve">
            [ 002 ] — Disciplines
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light tracking-[-0.02em] text-offwhite md:text-6xl">
            Core Skills
          </h2>
        </div>
        <span className="hidden font-mono text-xs uppercase tracking-[0.3em] text-offwhite/60 sm:inline">
          05 Areas
        </span>
      </div>

      {/* Grid — shared borders, sharp edges */}
      <div className="grid grid-cols-1 gap-px border-2 border-panel/25 bg-panel/25 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => {
          const Icon = skill.icon
          return (
            <div
              key={skill.title}
              className="group relative bg-charcoal p-6 transition-colors duration-300 hover:bg-mauve"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-mauve group-hover:text-offwhite" aria-hidden="true" />
                <span className="font-mono text-xs text-offwhite/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl font-light leading-tight text-offwhite text-balance">
                {skill.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-offwhite/60 group-hover:text-offwhite/90">
                {skill.desc}
              </p>
            </div>
          )
        })}
        {/* Signature filler cell */}
        <div className="flex flex-col justify-between bg-panel p-6">
          <Star className="h-6 w-6 text-charcoal" />
          <p className="mt-6 font-mono text-sm uppercase leading-relaxed tracking-[0.15em] text-charcoal">
            Full-stack
            <br />
            &amp; research
          </p>
        </div>
      </div>
    </section>
  )
}
