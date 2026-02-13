interface PageHeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
}

export function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="border-b-2 border-[#1E3A5F] px-6 pb-16 pt-32 lg:px-12 lg:pb-24 lg:pt-40">
      <div className="mx-auto max-w-[95vw]">
        {eyebrow && (
          <p className="text-sm font-medium tracking-wide text-[#006DFF]">{eyebrow}</p>
        )}
        <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-[#FFFFFF] md:text-6xl lg:text-[clamp(3rem,8vw,6rem)]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#8DA1B9] md:text-xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
