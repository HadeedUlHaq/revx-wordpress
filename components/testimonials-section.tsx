"use client"

import Marquee from "react-fast-marquee"

const testimonials = [
  {
    quote:
      "revx have provided an excellent service in maintaining and developing our database platforms. They respond to queries rapidly, and provide considerable expertise.",
    name: "Dr Julian Gilmore",
    role: "National Amyloidosis Centre, UCL/NHS",
  },
  {
    quote:
      "revx were proactive and professional from Day 1 they listened to what we needed and did not try to fit our requirement around their service offerings.",
    name: "Chris Tones",
    role: "IT Technical Architect, HM Government Planning Inspectorate",
  },
  {
    quote:
      "revx understood exactly what we needed from the getgo, with great professionalism and speedy turnaround. With their understanding of the industry we work in, along with their skill and expertise, revx has allowed us to continue giving the fantastic service our customers expect from us.",
    name: "Alyn Hockey",
    role: "VP Product Management, Fortra",
  },
  {
    quote:
      "revx provided our IT Cloud infrastructure and support for over 5 years. Not only did they exceed all our service delivery requests, but the organisation represented fantastic value for money.",
    name: "Charles Radclyffe",
    role: "CEO, BI Project Brokers",
  },
  {
    quote:
      "We have worked with revx on a number of website hosting and integration projects and we have been hugely impressed with their technical knowledge and their ability and willingness to assist with technical issues.",
    name: "Martyn King",
    role: "Managing Director, Fuel Communications",
  },
  {
    quote:
      "We\u2019ve found Humza and all the team at revx to be very professional and a pleasure to work with. Together we have been able to overcome some significant challenges and our partnership has allowed Sport England\u2019s digital communications to flourish",
    name: "Simon Osborn",
    role: "Senior Content Editor, Sport England",
  },
]

export function TestimonialsSection() {
  return (
    <section className="border-y-2 border-[#1E3A5F] py-16 lg:py-24">
      <div className="mb-12 px-6 lg:px-12">
        <div className="mx-auto max-w-[95vw]">
          <p className="text-sm font-medium tracking-wide text-[#006DFF]">
            Words from our customers
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#FFFFFF] md:text-5xl">
            Focus on your core business and let revx take care of your tech.
          </h2>
        </div>
      </div>
      <Marquee speed={40} gradient={false} pauseOnHover>
        {testimonials.map((testimonial, i) => (
          <div
            key={i}
            className="mx-3 flex w-[350px] flex-col border-2 border-[#1E3A5F] bg-[#0A1B2E] p-8 transition-all duration-300 hover:border-[#006DFF] hover:bg-[#006DFF] md:w-[450px] [&:hover_p]:text-[#FFFFFF] [&:hover_span]:text-[#FFFFFF]/80"
          >
            <p className="flex-1 text-sm leading-relaxed text-[#8DA1B9] transition-colors duration-300 md:text-base">
              {`\u201C${testimonial.quote}\u201D`}
            </p>
            <div className="mt-6 border-t-2 border-[#1E3A5F] pt-4">
              <p className="text-sm font-bold text-[#FFFFFF]">{testimonial.name}</p>
              <span className="text-xs text-[#8DA1B9] transition-colors duration-300">
                {testimonial.role}
              </span>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
