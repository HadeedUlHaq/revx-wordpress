import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function ServicesOverview() {
  return (
    <section className="border-y-2 border-[#1E3A5F] px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[95vw]">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium tracking-wide text-[#006DFF]">revx Services</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#FFFFFF] md:text-5xl lg:text-6xl">
              {"Say \u201Chello\u201D to revx, your holistic innovation environment"}
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-lg leading-relaxed text-[#8DA1B9]">
              revx brings together Managed Cloud, DevOps, Data and Artificial intelligence, and
              Security under one roof. The less time you spend choosing from multiple suppliers and
              managing them, the more time you have to deliver on your business goals and delight
              your customers.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-[#8DA1B9]">
              {"We\u2019re not tied to one supplier. It\u2019s important to us that the solutions we provide are 100 per cent aligned with your needs \u2014 one size most certainly does not fit all."}
            </p>
            <Link
              href="/services"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#006DFF] transition-colors hover:text-[#FFFFFF]"
            >
              Explore all services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Placeholder image area */}
        <div className="mt-16 flex aspect-[21/9] items-center justify-center border-2 border-[#1E3A5F] bg-[#112A46]">
          <div className="text-center">
            <span className="text-[6rem] font-bold leading-none text-[#1E3A5F] md:text-[10rem]">
              revx
            </span>
            <p className="mt-2 text-sm text-[#8DA1B9]">Services pyramid placeholder</p>
          </div>
        </div>
      </div>
    </section>
  )
}
