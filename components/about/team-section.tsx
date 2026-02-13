"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const team = [
  {
    name: "Amir Hashmi",
    role: "Founder & CEO",
    bio: "Amir is a senior technology and strategy expert with more than 20 years of experience in the industry, across a variety of vectors. He is the CEO of revx, a managed cloud, devops and data services company based in Central London, UK.",
    bioExpanded:
      "Prior to establishing revx, Amir held positions in a number of Global IT, finance, and technology companies. This experience has enabled him to support international leadership teams across industries including media, banking, oil and gas, health and life sciences. Amir takes a keen interest to support entrepreneurs and startups, and sits on several digital advisory boards for both UK and international organisations. He is currently the Chair of the \u201CData Trust Committee\u201D at UCLH, reviewing patient data access requests to accelerate research. Academically, Amir holds a BSc in Computing from the University of Westminster and has studied strategy, innovation and high-performance business at Imperial College and the Tuck Business School.",
  },
  {
    name: "Shariq Wagener",
    role: "Data & Analytics Director",
    bio: "Shariq has over 18 years of experience in the transport, aviation, public sector, health, and insurance industry from strategy, execution to embedding lasting operating models.",
    bioExpanded:
      "Shariq blends detailed understanding of business drivers with technical strengths to realise far-reaching efficiencies, enhance performance standards, and drive substantial cost savings through effective use of Agile methodologies. He is also an articulate communicator, able to present complex technical challenges clearly to senior business stakeholders, while equally translating complex business problems into structured technical deliverables.",
  },
]

export function TeamSection() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section className="border-y-2 border-[#1E3A5F] px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[95vw]">
        <p className="text-sm font-medium tracking-wide text-[#006DFF]">Leadership</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#FFFFFF] md:text-5xl">
          The Management Team
        </h2>

        <div className="mt-16 grid gap-px bg-[#1E3A5F] md:grid-cols-2">
          {team.map((member, i) => (
            <div key={i} className="flex flex-col bg-[#0A1B2E] p-8 lg:p-12">
              {/* Placeholder avatar */}
              <div className="flex h-20 w-20 items-center justify-center border-2 border-[#1E3A5F] bg-[#112A46]">
                <span className="text-2xl font-bold text-[#006DFF]">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-bold tracking-tight text-[#FFFFFF]">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#006DFF]">{member.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#8DA1B9] md:text-base">
                {member.bio}
              </p>
              {expanded === i && (
                <p className="mt-4 text-sm leading-relaxed text-[#8DA1B9] md:text-base">
                  {member.bioExpanded}
                </p>
              )}
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="mt-4 flex items-center gap-1 text-sm font-bold text-[#006DFF] transition-colors hover:text-[#FFFFFF]"
              >
                {expanded === i ? "Read Less" : "Read More"}
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${expanded === i ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
