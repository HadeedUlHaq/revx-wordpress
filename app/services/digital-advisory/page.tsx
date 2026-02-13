import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function DigitalAdvisoryPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Digital Advisory"
        title="Plan, transform, and grow with confidence."
        subtitle="Our experts guide your digital journey, helping you adopt technology that drives innovation and efficiency."
      />
      <ServiceDetail
        number="07"
        title="Digital Advisory"
        subtitle="Your strategic partner for digital transformation."
        description={[
          "Digital transformation isn't just about technology \u2014 it's about rethinking how your organisation creates value. Our Digital Advisory team helps you navigate complexity and drive meaningful change.",
          "We combine strategic thinking with practical execution to help you build a clear roadmap for your digital future.",
        ]}
        features={[
          {
            title: "Digital Transformation Strategy",
            description:
              "Comprehensive strategies that align technology investments with your business vision and goals for measurable outcomes.",
          },
          {
            title: "Technology Roadmapping",
            description:
              "Clear, phased technology roadmaps that guide your organisation through change with confidence and clarity.",
          },
          {
            title: "Business Process Optimisation",
            description:
              "Analysis and redesign of business processes to eliminate waste, reduce costs, and improve customer experience.",
          },
          {
            title: "Innovation & Emerging Technologies",
            description:
              "Exploration and adoption of emerging technologies like AI, IoT, and blockchain to give you a competitive edge.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
