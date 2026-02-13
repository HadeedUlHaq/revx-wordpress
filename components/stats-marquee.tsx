"use client"

import Marquee from "react-fast-marquee"

const stats = [
  { value: "23+", label: "Years in business" },
  { value: "24/7", label: "Support coverage" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "100+", label: "Active clients" },
  { value: "ISO 27001", label: "Certified" },
  { value: "7", label: "Global data centres" },
  { value: "AWS", label: "Certified partner" },
  { value: "Azure", label: "Partner" },
]

export function StatsMarquee() {
  return (
    <div className="border-y-2 border-[#1E3A5F] bg-[#0A1B2E] py-6">
      <Marquee speed={80} gradient={false} pauseOnHover>
        {stats.map((stat, i) => (
          <div key={i} className="mx-8 flex items-baseline gap-3 md:mx-12">
            <span className="text-4xl font-bold tracking-tight text-[#006DFF] md:text-5xl">
              {stat.value}
            </span>
            <span className="text-sm font-medium text-[#8DA1B9] md:text-base">{stat.label}</span>
          </div>
        ))}
      </Marquee>
    </div>
  )
}
