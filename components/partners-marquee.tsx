"use client"

import Marquee from "react-fast-marquee"

const partners = [
  "Fortra / Clearswift",
  "Microsoft Azure",
  "Microsoft Partner",
  "AWS",
  "Verizon",
  "BrambleHub",
  "Connect",
]

export function PartnersMarquee() {
  return (
    <section className="border-y-2 border-[#1E3A5F] bg-[#112A46] py-8">
      <p className="mb-6 text-center text-xs font-medium tracking-wide text-[#8DA1B9]">
        Our Partners, Awards and Accreditations
      </p>
      <Marquee speed={40} gradient={false} pauseOnHover>
        {partners.map((partner, i) => (
          <div
            key={i}
            className="mx-6 flex h-12 items-center justify-center border-2 border-[#1E3A5F] bg-[#0A1B2E] px-6 md:mx-10"
          >
            <span className="whitespace-nowrap text-sm font-medium text-[#8DA1B9]">
              {partner}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
