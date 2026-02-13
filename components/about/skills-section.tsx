"use client"

import { useEffect, useRef, useState } from "react"

const skills = [
  { label: "Advisory", percentage: 50 },
  { label: "CloudOps & DataOps", percentage: 75 },
  { label: "Application Hosting", percentage: 75 },
  { label: "Artificial Intelligence", percentage: 80 },
  { label: "IaaS", percentage: 90 },
  { label: "Networking & Connectivity", percentage: 75 },
  { label: "Support & Helpdesk", percentage: 65 },
]

function SkillBar({ label, percentage }: { label: string; percentage: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-[#FFFFFF]">{label}</span>
        <span className="text-2xl font-bold tracking-tight text-[#006DFF]">{percentage}%</span>
      </div>
      <div className="h-1 w-full bg-[#1E3A5F]">
        <div
          className="h-full bg-[#006DFF] transition-all duration-1000 ease-out"
          style={{ width: visible ? `${percentage}%` : "0%" }}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[95vw]">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium tracking-wide text-[#006DFF]">Our expertise</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#FFFFFF] md:text-5xl">
              Our Skills & Expertise
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#8DA1B9]">
              Our consultants and technical teams have a wealth of accumulated knowledge and
              experience, which they put to good use directly solving clients{"'"} business challenges
              rather than offering easy, generic solutions which ultimately don{"'"}t deliver.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-[#8DA1B9]">
              Our team holds AWS certifications (Solutions Architect, Developer and Cloud
              Practitioner) and Microsoft Azure Administrator Associate certifications. All
              delivered by certified PRINCE2 project managers.
            </p>
          </div>
          <div>
            <p className="mb-8 text-sm font-medium tracking-wide text-[#8DA1B9]">
              Where we spend our day
            </p>
            <div className="flex flex-col gap-6">
              {skills.map((skill) => (
                <SkillBar key={skill.label} {...skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
