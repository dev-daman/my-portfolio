import type { SVGProps } from "react"

/** Sharp 4-point star / asterisk used as a decorative accent. */
export function Star(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c.4 5.3 1.3 8.1 3.4 9.8 1.6 1.3 4.2 1.9 8.6 2.2-4.4.3-7 .9-8.6 2.2-2.1 1.7-3 4.5-3.4 9.8-.4-5.3-1.3-8.1-3.4-9.8C7 12.9 4.4 12.3 0 12c4.4-.3 7-.9 8.6-2.2C10.7 8.1 11.6 5.3 12 0Z" />
    </svg>
  )
}

const marqueeItems = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "Vercel",
  "Python",
  "PyTorch",
  "Scikit-Learn",
  "Pandas",
  "NumPy",
  "Vector Databases",
  "Model Deployment",
]

export function SkillsMarquee() {
  const doubled = [...marqueeItems, ...marqueeItems]
  return (
    <div className="overflow-hidden border-y-2 border-mauve bg-charcoal py-4">
      <div className="marquee-mask flex">
        <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="px-8 font-mono text-sm uppercase tracking-[0.35em] text-offwhite">
                {item}
              </span>
              <span aria-hidden="true" className="font-mono text-mauve/70">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
