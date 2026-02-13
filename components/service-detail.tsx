import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface ServiceDetailProps {
  number: string
  title: string
  subtitle: string
  description: string[]
  features: { title: string; description: string }[]
  ctaText?: string
}

export function ServiceDetail({
  number,
  title,
  subtitle,
  description,
  features,
  ctaText = "Talk to our team about this service",
}: ServiceDetailProps) {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[95vw]">
        {/* Header */}
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <span
              aria-hidden="true"
              className="text-[6rem] font-bold leading-none text-[#112A46] md:text-[8rem]"
            >
              {number}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#FFFFFF] md:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-[#006DFF]">{subtitle}</p>
          </div>
          <div className="flex flex-col justify-end">
            {description.map((p, i) => (
              <p key={i} className="mt-6 first:mt-0 text-lg leading-relaxed text-[#8DA1B9]">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div className="mt-24 grid gap-px bg-[#1E3A5F] md:grid-cols-2">
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex flex-col bg-[#0A1B2E] p-8 lg:p-12"
            >
              <span className="text-sm font-bold text-[#006DFF]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#FFFFFF]">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8DA1B9]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 flex flex-col items-center border-2 border-[#1E3A5F] bg-[#112A46] p-12 text-center lg:p-20">
          <h3 className="text-2xl font-bold tracking-tight text-[#FFFFFF] md:text-4xl">
            Ready to get started?
          </h3>
          <p className="mt-4 max-w-xl text-[#8DA1B9]">
            {ctaText}
          </p>
          <Link
            href="/contact"
            className="group mt-8 flex items-center gap-3 bg-[#006DFF] px-8 py-4 text-sm font-bold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#0058CC]"
          >
            GET IN TOUCH
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
