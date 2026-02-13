import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function DataAIPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="AI & Data"
        title="Make data your superpower."
        subtitle="We turn raw information into insights, predictions, and automated solutions that drive smarter decisions."
      />
      <ServiceDetail
        number="03"
        title="Artificial Intelligence & Data"
        subtitle="Intelligent solutions powered by your data."
        description={[
          "Data is the most valuable asset your organisation has. We help you harness it with cutting-edge AI, machine learning, and analytics solutions that deliver measurable business impact.",
          "From strategy to implementation, we work with you to build data-driven capabilities that give you a competitive edge.",
        ]}
        features={[
          {
            title: "AI & Machine Learning",
            description:
              "Custom AI models and machine learning solutions that automate processes, uncover insights, and drive innovation.",
          },
          {
            title: "Business Intelligence & Analytics",
            description:
              "Dashboards, reporting, and analytics platforms that give you real-time visibility into your business performance.",
          },
          {
            title: "Data Strategy & Engineering",
            description:
              "End-to-end data architecture, pipelines, and governance frameworks that ensure your data is clean, accessible, and secure.",
          },
          {
            title: "Predictive Insights & Automation",
            description:
              "Predictive models and automated workflows that help you anticipate trends, optimise operations, and reduce risk.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
