import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function ProfessionalServicesPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Professional Services"
        title="Expert delivery, every time."
        subtitle="Get the expertise you need, when you need it. Our consultants deliver projects on time, on budget, and with real business impact."
      />
      <ServiceDetail
        number="06"
        title="Professional Services"
        subtitle="Strategic expertise meets hands-on delivery."
        description={[
          "Our Professional Services team brings deep technical expertise and proven delivery methodologies to every engagement. We work as an extension of your team to deliver complex projects with precision.",
          "Whether you need a strategic assessment, a major system integration, or hands-on project management, we have the skills and experience to deliver.",
        ]}
        features={[
          {
            title: "IT Strategy & Consultancy",
            description:
              "Strategic advice and technology assessments that help you make informed decisions about your IT investments.",
          },
          {
            title: "Project & Programme Management",
            description:
              "Certified PRINCE2 project managers who deliver complex programmes on time, on budget, and to the highest standards.",
          },
          {
            title: "Systems Integration",
            description:
              "Seamless integration of disparate systems, platforms, and applications to create unified, efficient workflows.",
          },
          {
            title: "Technical Assessments & Audits",
            description:
              "Thorough assessments of your current technology estate with clear recommendations for improvement and optimisation.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
