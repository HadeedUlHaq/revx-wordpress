import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const posts = [
  {
    date: "January 2026",
    category: "Cloud",
    title: "The Future of Multi-Cloud Strategy in 2026",
    excerpt:
      "As organisations mature in their cloud adoption journey, multi-cloud strategies are becoming the norm rather than the exception. Here's what you need to know.",
  },
  {
    date: "December 2025",
    category: "Cyber Security",
    title: "Zero Trust Architecture: A Practical Guide for SMEs",
    excerpt:
      "Zero Trust isn't just for enterprise. We break down how small and medium businesses can implement effective zero trust security without breaking the bank.",
  },
  {
    date: "November 2025",
    category: "AI & Data",
    title: "Responsible AI: Building Trust in Machine Learning",
    excerpt:
      "With AI becoming embedded in every business process, responsible implementation is no longer optional. Our guide to building ethical, transparent AI systems.",
  },
  {
    date: "October 2025",
    category: "DevOps",
    title: "Platform Engineering: The Next Evolution of DevOps",
    excerpt:
      "Platform engineering is reshaping how teams build and deliver software. We explore what this means for your engineering organisation.",
  },
  {
    date: "September 2025",
    category: "Managed Services",
    title: "Why Managed IT Services Are Critical for Growth",
    excerpt:
      "Growing businesses face a choice: build an internal IT team or partner with a managed services provider. Here's why the latter often wins.",
  },
  {
    date: "August 2025",
    category: "Cloud",
    title: "FinOps: Mastering Cloud Cost Management",
    excerpt:
      "Cloud costs spiralling out of control? FinOps practices can help you regain visibility and optimise your cloud spend without sacrificing performance.",
  },
]

export default function BlogPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Blog & Insights"
        title="Thoughts, guides, and industry perspectives."
        subtitle="Expert insights from the revx team on cloud, security, AI, and everything in between."
      />

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[95vw]">
          <div className="grid gap-px bg-[#1E3A5F] md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <article
                key={i}
                className="group flex flex-col bg-[#0A1B2E] p-8 transition-all duration-300 hover:bg-[#112A46] lg:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#8DA1B9]">{post.date}</span>
                  <span className="border border-[#1E3A5F] px-3 py-1 text-xs font-medium text-[#006DFF]">
                    {post.category}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-[#FFFFFF]">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#8DA1B9]">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-1 text-sm font-bold text-[#006DFF] transition-colors group-hover:text-[#FFFFFF]">
                  Read more
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
