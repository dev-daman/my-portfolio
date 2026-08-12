import { SiteHeader } from "@/components/portfolio/site-header"
import { Hero } from "@/components/portfolio/hero"
import { SkillsMarquee } from "@/components/portfolio/accents"
import { Skills } from "@/components/portfolio/skills"
import { Projects } from "@/components/portfolio/projects"
import { Contact, SiteFooter } from "@/components/portfolio/contact"

export default function Page() {
  return (
    <div className="min-h-screen bg-slate">
      <SiteHeader />
      <main>
        <Hero />
        <div className="mt-16 md:mt-24">
          <SkillsMarquee />
        </div>
        <Skills />
        <Projects />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
