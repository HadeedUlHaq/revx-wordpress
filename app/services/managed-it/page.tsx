import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function ManagedITPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Managed IT"
        title="Keep your business running at full speed."
        subtitle="Proactive IT support that handles the tech so you can focus on growth."
      />
      <ServiceDetail
        number="04"
        title="Managed IT Services"
        subtitle="Reliable IT, from helpdesk to infrastructure."
        description={[
          "From day-to-day helpdesk support to strategic infrastructure management, our Managed IT Services keep your business running smoothly and securely.",
          "We act as an extension of your team, providing proactive monitoring, rapid issue resolution, and the strategic guidance you need to stay ahead.",
        ]}
        features={[
          {
            title: "IT Support & Helpdesk",
            description:
              "Responsive, friendly support for your team with guaranteed SLAs and rapid resolution times.",
          },
          {
            title: "Network & Infrastructure",
            description:
              "Design, deployment, and management of robust network infrastructure that supports your business needs.",
          },
          {
            title: "Device & Endpoint Management",
            description:
              "Secure, managed devices with automated patching, compliance monitoring, and remote management capabilities.",
          },
          {
            title: "Backup & Disaster Recovery",
            description:
              "Comprehensive backup strategies and tested disaster recovery plans to protect your critical data and minimise downtime.",
          },
          {
            title: "IT Asset Management",
            description:
              "Full lifecycle management of your IT assets, from procurement through to secure disposal and recycling.",
          },
          {
            title: "Strategic IT Planning",
            description:
              "Technology roadmapping and budgeting aligned with your business goals to ensure your IT investments deliver maximum value.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
