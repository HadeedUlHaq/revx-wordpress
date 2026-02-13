import Link from "next/link"
import { Linkedin, Twitter, Youtube } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

const serviceLinks = [
  { label: "Managed Cloud", href: "/services/managed-cloud" },
  { label: "Application Engineering", href: "/services/application-engineering" },
  { label: "Cyber Security", href: "/services/cyber-security" },
  { label: "Data & AI", href: "/services/data-ai" },
  { label: "Managed IT Services", href: "/services/managed-it" },
  { label: "Professional Services", href: "/services/professional-services" },
  { label: "Digital Advisory", href: "/services/digital-advisory" },
]

export function Footer() {
  return (
    <footer className="border-t-2 border-[#1E3A5F] bg-[#0A1B2E]">
      {/* CTA Section */}
      <div className="border-b-2 border-[#1E3A5F] px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-[95vw]">
          <p className="text-lg font-medium text-[#8DA1B9]">Talk to us today</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#FFFFFF] md:text-6xl lg:text-7xl">
            {"Don't be shy, say hello."}
          </h2>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border-2 border-[#006DFF] bg-[#006DFF] px-8 py-4 text-sm font-bold text-[#FFFFFF] transition-all hover:scale-105 active:scale-95"
            >
              Contact Us
            </Link>
            <a
              href="mailto:info@revx.cloud"
              className="inline-flex items-center justify-center border-2 border-[#1E3A5F] px-8 py-4 text-sm font-bold text-[#FFFFFF] transition-all hover:border-[#006DFF] hover:bg-[#006DFF]"
            >
              info@revx.cloud
            </a>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="grid gap-12 px-6 py-16 md:grid-cols-3 lg:px-12">
        <div>
          <Link href="/" className="inline-block">
            <span className="text-3xl font-bold tracking-tight text-[#FFFFFF]">
              rev<span className="text-[#006DFF]">x</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8DA1B9]">
            Award winning technology services since 2002. Cloud, Cyber, AI, Engineering under one roof.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center border-2 border-[#1E3A5F] text-[#8DA1B9] transition-all hover:border-[#006DFF] hover:bg-[#006DFF] hover:text-[#FFFFFF]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center border-2 border-[#1E3A5F] text-[#8DA1B9] transition-all hover:border-[#006DFF] hover:bg-[#006DFF] hover:text-[#FFFFFF]"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center border-2 border-[#1E3A5F] text-[#8DA1B9] transition-all hover:border-[#006DFF] hover:bg-[#006DFF] hover:text-[#FFFFFF]"
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide text-[#FFFFFF]">Quick Links</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide text-[#FFFFFF]">Services</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-2 border-[#1E3A5F] px-6 py-6 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-[#8DA1B9]">
            {`Copyright \u00A9 ${new Date().getFullYear()} revx. All rights reserved.`}
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="text-xs text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              className="text-xs text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
