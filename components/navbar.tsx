"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Managed Cloud", href: "/services/managed-cloud" },
      { label: "Application Engineering", href: "/services/application-engineering" },
      { label: "Cyber Security", href: "/services/cyber-security" },
      { label: "Data & AI", href: "/services/data-ai" },
      { label: "Managed IT Services", href: "/services/managed-it" },
      { label: "Professional Services", href: "/services/professional-services" },
      { label: "Digital Advisory", href: "/services/digital-advisory" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[#1E3A5F] bg-[#0A1B2E]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-[#FFFFFF]">
            rev<span className="text-[#006DFF]">x</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="group relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
                >
                  {link.label}
                  <ChevronDown className="h-3 w-3" />
                </Link>
                {servicesOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="border-2 border-[#1E3A5F] bg-[#0A1B2E] p-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block whitespace-nowrap px-4 py-2 text-sm text-[#8DA1B9] transition-colors hover:bg-[#006DFF] hover:text-[#FFFFFF]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden border-2 border-[#006DFF] bg-[#006DFF] px-6 py-2 text-sm font-bold text-[#FFFFFF] transition-all hover:scale-105 active:scale-95 lg:block"
          >
            Get in touch
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-[#FFFFFF] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t-2 border-[#1E3A5F] bg-[#0A1B2E] px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className="flex w-full items-center justify-between text-lg font-medium text-[#FFFFFF]"
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {servicesOpen && (
                    <div className="mt-2 flex flex-col gap-2 border-l-2 border-[#1E3A5F] pl-4">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-sm text-[#8DA1B9] transition-colors hover:text-[#FFFFFF]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-[#FFFFFF]"
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 border-2 border-[#006DFF] bg-[#006DFF] px-6 py-3 text-center text-sm font-bold text-[#FFFFFF]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
