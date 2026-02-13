import { ServiceCard } from "@/components/service-card"

const services = [
  {
    number: "01",
    title: "Cloud Solutions",
    description:
      "We manage infrastructure and applications on our own cloud platform as well as integrating your public cloud, including AWS, Azure and Google cloud.",
    href: "/services/managed-cloud",
    items: [
      "Cloud Hosting & Infrastructure",
      "Cloud Migration",
      "Cloud Management & Optimisation",
    ],
  },
  {
    number: "02",
    title: "Data & Artificial Intelligence",
    description:
      "Traverse the digital landscape with our data and AI solutions. Highly skilled engineers and consultants that can help your organisation from basic to advanced data and AI solutions.",
    href: "/services/data-ai",
    items: ["AI & Machine Learning", "Business Intelligence & Analytics", "Data Strategy & Engineering"],
  },
  {
    number: "03",
    title: "Cyber Security",
    description:
      "revx offers a range of cloud and SaaS-based cyber-security services to help keep your organisation safe and secure.",
    href: "/services/cyber-security",
    items: ["Managed Security Services", "Vulnerability & Pen Testing", "Compliance & Risk"],
  },
  {
    number: "04",
    title: "Software Development",
    description:
      "With over 22 years of experience in designing, building and operating complex software applications we are the go to partner for anything digital.",
    href: "/services/professional-services",
    items: [
      "Custom Software & Web Apps",
      "Mobile Solutions",
      "API Integration & Microservices",
    ],
  },
]

export function FocusSection() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[95vw]">
        <div className="mb-16">
          <p className="text-sm font-medium tracking-wide text-[#006DFF]">
            Focus on your core business
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#FFFFFF] md:text-5xl lg:text-6xl">
            Let revx take care of
            <br />
            your technology & data
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8DA1B9]">
            We help our clients innovate faster and smarter by giving them robust, reliable and
            secure managed services, such as Cloud, DevOps, Data and Artificial intelligence, and
            Security, all under one roof.
          </p>
        </div>

        <div className="grid gap-px bg-[#1E3A5F] md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.number} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
