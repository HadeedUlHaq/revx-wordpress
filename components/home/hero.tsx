import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-32 lg:px-12 lg:pb-32 lg:pt-44">
      {/* Large decorative background text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 select-none text-[8rem] font-bold leading-none text-[#112A46] md:text-[12rem] lg:text-[16rem]"
      >
        revx
      </div>

      <div className="relative mx-auto max-w-[95vw]">
        <p className="text-sm font-medium tracking-wide text-[#006DFF]">
          Award winning technology services since 2002
        </p>

        <h1 className="mt-6 text-[clamp(3rem,12vw,14rem)] font-bold leading-[1.1] tracking-tight text-[#FFFFFF]">
          Cloud, Cyber,
          <br />
          <span className="text-[#006DFF]">AI</span>, Engineering
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8DA1B9] md:text-xl lg:text-2xl">
          Managed Services | Consultancy & Advisory | Professional Services
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-6">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 border-2 border-[#006DFF] bg-[#006DFF] px-8 py-4 text-sm font-bold text-[#FFFFFF] transition-all hover:scale-105 active:scale-95"
          >
            Find out more
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-2 border-[#1E3A5F] px-8 py-4 text-sm font-bold text-[#FFFFFF] transition-all hover:border-[#006DFF] hover:bg-[#006DFF]"
          >
            Contact us
          </Link>
        </div>

        <div className="mt-12 flex flex-col gap-6 text-sm text-[#8DA1B9] sm:flex-row sm:gap-12">
          <a href="mailto:info@revx.cloud" className="transition-colors hover:text-[#FFFFFF]">
            info@revx.cloud
          </a>
          <a href="tel:02070606032" className="transition-colors hover:text-[#FFFFFF]">
            020-7060-6032
          </a>
        </div>
      </div>
    </section>
  )
}
