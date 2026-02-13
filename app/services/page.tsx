import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ServiceCard } from "@/components/service-card"
import { PartnersMarquee } from "@/components/partners-marquee"
import { Footer } from "@/components/footer"

const services = [
  {
    number: "01",
    title: "Managed Cloud",
    description:
      "Future-proof your business with cloud solutions that scale. From migration to management, we make the cloud simple, secure, and cost-efficient\u2014so your teams can focus on what they do best.",
    href: "/services/managed-cloud",
    items: [
      "Cloud Hosting & Infrastructure",
      "Cloud Migration",
      "Cloud Management & Optimisation",
      "DevOps & Automation",
      "Kubernetes & Container Management",
    ],
  },
  {
    number: "02",
    title: "Application Engineering",
    description:
      "Turn ideas into impact. We design and build applications that work smarter, run faster, and deliver real business results.",
    href: "/services/professional-services",
    items: [
      "Custom Software & Web Apps",
      "Mobile Solutions for Every Device",
      "API Integration & Microservices",
      "Modernisation & Ongoing Support",
    ],
  },
  {
    number: "03",
    title: "Artificial Intelligence & Data",
    description:
      "Make data your superpower. We turn raw information into insights, predictions, and automated solutions that drive smarter decisions.",
    href: "/services/data-ai",
    items: [
      "AI & Machine Learning",
      "Business Intelligence & Analytics",
      "Data Strategy & Engineering",
      "Predictive Insights & Automation",
    ],
  },
  {
    number: "04",
    title: "Managed IT Services",
    description:
      "Keep your business running at full speed with proactive IT support. We handle the tech, so you can focus on growth.",
    href: "/services/managed-it",
    items: [
      "IT Support & Helpdesk",
      "Network & Infrastructure",
      "Device & Endpoint Management",
      "Backup & Disaster Recovery",
      "IT Asset Management",
    ],
  },
  {
    number: "05",
    title: "Cyber Security",
    description:
      "Stay ahead of threats with security that works around the clock. We protect your people, data, and reputation so you can operate with confidence.",
    href: "/services/cyber-security",
    items: [
      "Managed Security Services: 24/7 monitoring",
      "Vulnerability & Pen Testing",
      "Compliance & Risk",
      "Training & Awareness",
    ],
  },
  {
    number: "06",
    title: "Professional Services",
    description:
      "Get the expertise you need, when you need it. Our consultants deliver projects on time, on budget, and with real business impact.",
    href: "/services/professional-services",
    items: [
      "IT Strategy & Consultancy",
      "Project & Programme Management",
      "Systems Integration",
      "Technical Assessments & Audits",
    ],
  },
  {
    number: "07",
    title: "Digital Advisory",
    description:
      "Plan, transform, and grow with confidence. Our experts guide your digital journey, helping you adopt technology that drives innovation and efficiency.",
    href: "/services/digital-advisory",
    items: [
      "Digital Transformation Strategy",
      "Technology Roadmapping",
      "Business Process Optimisation",
      "Innovation & Emerging Technologies",
    ],
  },
]

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="revx Services"
        title="Focus on your core business and let revx take care of your tech."
        subtitle="We bring together Managed Cloud, DevOps, Data and AI, and Security under one roof. The less time you spend managing suppliers, the more time you have to deliver on your business goals."
      />

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[95vw]">
          <div className="grid gap-px bg-[#1E3A5F] md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.number} {...service} />
            ))}
            {/* Empty cell to fill the grid */}
            <div className="hidden border-2 border-[#1E3A5F] bg-[#0A1B2E] p-12 lg:flex lg:items-center lg:justify-center">
              <span className="text-[8rem] font-bold leading-none text-[#112A46]">
                {"+"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <PartnersMarquee />
      <Footer />
    </main>
  )
}
