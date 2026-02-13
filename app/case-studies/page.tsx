import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const caseStudies = [
  {
    number: "01",
    client: "HM Government Planning Inspectorate",
    title: "Cloud Migration & Infrastructure Modernisation",
    description:
      "Migrated legacy on-premise infrastructure to a fully managed cloud environment, reducing operational costs and improving uptime to 99.99%.",
    tags: ["Cloud Migration", "AWS", "DevOps"],
  },
  {
    number: "02",
    client: "National Amyloidosis Centre, UCL/NHS",
    title: "Database Platform Development & Support",
    description:
      "Provided expert database maintenance and development services, enabling the research team to focus on life-saving medical research.",
    tags: ["Database", "Healthcare", "Managed Services"],
  },
  {
    number: "03",
    client: "Sport England",
    title: "Digital Communications Platform",
    description:
      "Partnered to overcome significant technical challenges, enabling Sport England's digital communications to flourish and reach wider audiences.",
    tags: ["Digital", "Web Platform", "Support"],
  },
  {
    number: "04",
    client: "Fortra / Clearswift",
    title: "Enterprise Cyber Security Solutions",
    description:
      "Delivered tailored infrastructure and support services, allowing Fortra to continue providing exceptional security solutions to their global customer base.",
    tags: ["Cyber Security", "Infrastructure", "Enterprise"],
  },
]

export default function CaseStudiesPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Case Studies"
        title="Real results, real impact."
        subtitle="See how we've helped organisations across industries transform their technology and achieve measurable business outcomes."
      />

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[95vw]">
          <div className="grid gap-px bg-[#1E3A5F] md:grid-cols-2">
            {caseStudies.map((study) => (
              <div
                key={study.number}
                className="group flex flex-col bg-[#0A1B2E] p-8 transition-all duration-300 hover:bg-[#112A46] lg:p-12"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[4rem] font-bold leading-none text-[#112A46] md:text-[6rem]">
                    {study.number}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-[#1E3A5F] transition-colors duration-300 group-hover:text-[#006DFF]" />
                </div>
                <p className="mt-4 text-sm font-medium text-[#006DFF]">{study.client}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#FFFFFF]">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8DA1B9] md:text-base">
                  {study.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#1E3A5F] px-3 py-1 text-xs font-medium text-[#8DA1B9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 flex flex-col items-center border-2 border-[#1E3A5F] bg-[#112A46] p-12 text-center lg:p-20">
            <h3 className="text-2xl font-bold tracking-tight text-[#FFFFFF] md:text-4xl">
              Want to be our next success story?
            </h3>
            <p className="mt-4 max-w-xl text-[#8DA1B9]">
              {"Let's discuss how revx can help your organisation achieve its technology goals."}
            </p>
            <Link
              href="/contact"
              className="group mt-8 flex items-center gap-3 bg-[#006DFF] px-8 py-4 text-sm font-bold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#0058CC]"
            >
              GET IN TOUCH
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
