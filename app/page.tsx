import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/home/hero"
import { StatsMarquee } from "@/components/stats-marquee"
import { FocusSection } from "@/components/home/focus-section"
import { ServicesOverview } from "@/components/home/services-overview"
import { MissionSection } from "@/components/home/mission-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsMarquee />
      <FocusSection />
      <ServicesOverview />
      <MissionSection />
      <TestimonialsSection />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
