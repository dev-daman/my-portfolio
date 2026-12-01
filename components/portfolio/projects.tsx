import { ArrowUpRight } from "lucide-react"
import { Star } from "./accents"

interface Project {
  index: string
  title: string
  role: string
  desc: string
  tags: string[]
  href: string
}

const projects: Project[] = [
  {
    index: "01",
    title: "GeoAI Urban Site-Selection Engine",
    role: "GeoAI · ML",
    desc: "Divides Bengaluru into 1,270 Uber H3 (Res-9) hexagons, engineers spatial lag and POI entropy features from 10.5k+ OpenStreetMap POIs, and trains LightGBM with 5-fold Spatial Block CV (0.8524 ROC-AUC, 0.6890 PR-AUC) to flag 42 whitespace zones with per-cell SHAP drivers served via FastAPI.",
    tags: ["Python", "LightGBM", "SHAP", "H3", "FastAPI", "MapLibre"],
    href: "https://github.com/dev-daman/geo-site-scorer",
  },
  {
    index: "02",
    title: "Spatial Workspace & Catchment Analyzer",
    role: "Full-Stack GIS",
    desc: "Interactive Web GIS platform for geodesic radius catchments (ST_DWithin), custom polygon containment (ST_Within, ST_Area), and GIST-indexed K-Nearest Neighbor lookups over PostGIS—complete with JWT auth, transactional CSV/GeoJSON bulk ingestion, and a live H3 GeoAI overlay.",
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "PostGIS", "Docker"],
    href: "https://github.com/dev-daman/spatial-workspace",
  },
  {
    index: "03",
    title: "Bulk RNA-Seq Differential Expression Pipeline",
    role: "Bioinformatics",
    desc: "Reproducible R-based transcriptomics workflow analyzing airway smooth muscle RNA-Seq counts, covering count normalization, differential gene expression modeling, and publication-grade statistical visualization.",
    tags: ["R", "RNA-Seq", "Bioconductor", "Data Analysis"],
    href: "https://github.com/dev-daman/bioinformatics-portfolio",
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
        {projects.map((project, i) => (
          <a
            key={project.index}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col bg-charcoal p-7 transition-colors duration-300 hover:bg-slate md:p-9 ${
              projects.length % 2 === 1 && i === projects.length - 1 ? "md:col-span-2" : ""
            }`}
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
          </a>
        ))}
      </div>
    </section>
  )
}