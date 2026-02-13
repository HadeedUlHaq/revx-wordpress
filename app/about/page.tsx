import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { StatsMarquee } from "@/components/stats-marquee"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"
import { AboutContent } from "@/components/about/about-content"
import { TeamSection } from "@/components/about/team-section"
import { SkillsSection } from "@/components/about/skills-section"

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="About revx"
        title="We're not AWS or Microsoft, so why go with us?"
        subtitle="We will exceed your expectations."
      />
      <StatsMarquee />
      <AboutContent />
      <TeamSection />
      <SkillsSection />
      <TestimonialsSection />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
