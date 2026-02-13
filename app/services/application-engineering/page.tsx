import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function ApplicationEngineeringPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Application Engineering"
        title="Turn ideas into impact."
        subtitle="We design and build applications that work smarter, run faster, and deliver real business results."
      />
      <ServiceDetail
        number="02"
        title="Application Engineering"
        subtitle="Custom software, built to perform."
        description={[
          "Whether you need a new customer-facing application, internal tools, or a complete digital platform, our engineering team delivers high-quality software that solves real problems.",
          "We follow agile methodologies and modern engineering practices to deliver solutions rapidly while maintaining the highest standards of quality and security.",
        ]}
        features={[
          {
            title: "Custom Software & Web Apps",
            description:
              "Bespoke web applications built with modern frameworks and architectures, designed for performance, scalability, and maintainability.",
          },
          {
            title: "Mobile Solutions",
            description:
              "Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android devices.",
          },
          {
            title: "API Integration & Microservices",
            description:
              "RESTful and GraphQL APIs, microservices architectures, and seamless integrations that connect your systems and data.",
          },
          {
            title: "Modernisation & Ongoing Support",
            description:
              "Legacy system modernisation, technical debt reduction, and ongoing support to keep your applications running at their best.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
