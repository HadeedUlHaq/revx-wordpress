import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface ServiceCardProps {
  number: string
  title: string
  description: string
  href: string
  items?: string[]
}

export function ServiceCard({ number, title, description, href, items }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col border-2 border-[#1E3A5F] bg-[#0A1B2E] p-8 transition-all duration-300 hover:border-[#006DFF] hover:bg-[#006DFF] lg:p-12"
    >
      <div className="flex items-start justify-between">
        <span className="text-[4rem] font-bold leading-none text-[#112A46] transition-colors duration-300 group-hover:text-[#FFFFFF]/20 md:text-[6rem]">
          {number}
        </span>
        <ArrowUpRight className="h-6 w-6 text-[#1E3A5F] transition-colors duration-300 group-hover:text-[#FFFFFF]" />
      </div>
      <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#FFFFFF] md:text-3xl">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#8DA1B9] transition-colors duration-300 group-hover:text-[#FFFFFF]/80 md:text-base">
        {description}
      </p>
      {items && items.length > 0 && (
        <ul className="mt-6 flex flex-col gap-2">
          {items.map((item, i) => (
            <li
              key={i}
              className="text-xs text-[#8DA1B9] transition-colors duration-300 before:mr-2 before:inline-block before:h-1 before:w-1 before:bg-[#006DFF] before:content-[''] group-hover:text-[#FFFFFF]/70 group-hover:before:bg-[#FFFFFF] md:text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </Link>
  )
}
