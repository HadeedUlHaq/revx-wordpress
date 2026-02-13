import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceDetail } from "@/components/service-detail"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

export default function CyberSecurityPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Cyber Security"
        title="Stay ahead of threats."
        subtitle="We protect your people, data, and reputation so you can operate with confidence."
      />
      <ServiceDetail
        number="05"
        title="Cyber Security"
        subtitle="Defence in depth, peace of mind."
        description={[
          "Cyber threats are evolving faster than ever. Our comprehensive security services protect your organisation from the inside out, with 24/7 monitoring, proactive threat detection, and rapid incident response.",
          "We take a risk-based approach, tailoring our security solutions to your specific threat landscape and compliance requirements.",
        ]}
        features={[
          {
            title: "Managed Security Services",
            description:
              "24/7 security monitoring, threat detection, and incident response to keep your organisation safe around the clock.",
          },
          {
            title: "Vulnerability & Penetration Testing",
            description:
              "Regular assessments to identify weaknesses before attackers do, with actionable remediation guidance.",
          },
          {
            title: "Compliance & Risk Management",
            description:
              "Frameworks and controls to meet regulatory requirements including ISO 27001, GDPR, Cyber Essentials, and more.",
          },
          {
            title: "Security Awareness Training",
            description:
              "Engaging training programmes that turn your people into your strongest line of defence against social engineering and phishing.",
          },
        ]}
      />
      <PartnersMarquee />
      <Footer />
    </main>
  )
}
