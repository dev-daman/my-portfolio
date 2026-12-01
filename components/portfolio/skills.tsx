const skills = [
  {
    title: "Full-Stack & Spatial Web",
    desc: "Building interactive web applications, spatial REST APIs, and containerized backends—from MapLibre interfaces to PostGIS query engines.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL / PostGIS",
      "MapLibre GL JS",
      "Docker",
    ],
  },
  {
    title: "Machine Learning & GeoAI",
    desc: "Designing, validating, and serving spatial ML pipelines—from Uber H3 feature engineering and LightGBM modeling to SHAP explainability via FastAPI.",
    tags: [
      "Python",
      "LightGBM",
      "PyTorch",
      "scikit-learn",
      "SHAP",
      "GeoPandas",
      "Uber H3",
      "FastAPI",
    ],
  },
  {
    title: "Bioinformatics & Data",
    desc: "Analyzing high-dimensional biological datasets with reproducible statistical workflows for transcriptomics and differential expression.",
    tags: ["R", "DESeq2", "Bulk RNA-Seq", "Pandas", "NumPy"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="mx-auto mt-20 max-w-7xl px-4 md:mt-28 md:px-6">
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
          03 Pillars
        </span>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-px border-2 border-panel/25 bg-panel/25 md:grid-cols-3">
        {skills.map((skill, i) => (
          <article
            key={skill.title}
            className="group flex min-h-[25rem] flex-col bg-charcoal p-6 transition-colors duration-300 hover:bg-mauve md:p-8"
          >
            <div className="flex items-center justify-between border-b border-panel/20 pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-mauve group-hover:text-offwhite">
                {String(i + 1).padStart(2, "0")} / Core Pillar
              </span>
            </div>
            <h3 className="mt-7 font-serif text-3xl font-light leading-tight text-offwhite text-balance md:text-4xl">
              {skill.title}
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-offwhite/70 group-hover:text-offwhite/90 md:text-base">
              {skill.desc}
            </p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label={`${skill.title} tech stack`}>
              {skill.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-mauve/60 px-2.5 py-1.5 font-mono text-[0.65rem] text-offwhite/80 group-hover:border-offwhite/60"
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