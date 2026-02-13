import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function ManagedCloudPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Managed Cloud"
        title="Cloud solutions that scale with you."
        subtitle="From migration to management, we make the cloud simple, secure, and cost-efficient."
      />
      <ServiceDetail
        number="01"
        title="Managed Cloud"
        subtitle="Future-proof infrastructure, zero headaches."
        description={[
          "Whether you're looking to migrate to the cloud, optimise your existing infrastructure, or need ongoing managed services, our team has the expertise to deliver.",
          "We work across AWS, Azure, and Google Cloud to design, build, and manage solutions that are tailored to your specific needs and budget.",
        ]}
        features={[
          {
            title: "Cloud Hosting & Infrastructure",
            description:
              "Scalable, resilient hosting on AWS, Azure, or GCP designed around your workload requirements and growth trajectory.",
          },
          {
            title: "Cloud Migration",
            description:
              "Seamless migration strategies that minimise disruption while maximising the benefits of modern cloud platforms.",
          },
          {
            title: "Cloud Management & Optimisation",
            description:
              "Proactive monitoring, cost optimisation, and performance tuning to ensure your cloud environment runs at peak efficiency.",
          },
          {
            title: "DevOps & Automation",
            description:
              "CI/CD pipelines, infrastructure as code, and automated workflows to accelerate delivery and reduce human error.",
          },
          {
            title: "Kubernetes & Container Management",
            description:
              "Container orchestration and management for scalable, portable applications that run anywhere.",
          },
          {
            title: "24/7 Support & Monitoring",
            description:
              "Round-the-clock monitoring and support to keep your infrastructure running smoothly at all times.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
