"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start justify-center border-2 border-[#1E3A5F] bg-[#112A46] p-12">
        <h3 className="text-2xl font-bold text-[#FFFFFF]">Thank you for reaching out.</h3>
        <p className="mt-4 text-[#8DA1B9]">
          We{"'"}ll get back to you within 24 hours. In the meantime, feel free to explore our services.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName" className="text-sm font-medium text-[#FFFFFF]">
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="border-2 border-[#1E3A5F] bg-[#112A46] px-4 py-3 text-sm text-[#FFFFFF] outline-none transition-colors placeholder:text-[#4A6A8A] focus:border-[#006DFF]"
            placeholder="John"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lastName" className="text-sm font-medium text-[#FFFFFF]">
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="border-2 border-[#1E3A5F] bg-[#112A46] px-4 py-3 text-sm text-[#FFFFFF] outline-none transition-colors placeholder:text-[#4A6A8A] focus:border-[#006DFF]"
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-[#FFFFFF]">
          Work Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="border-2 border-[#1E3A5F] bg-[#112A46] px-4 py-3 text-sm text-[#FFFFFF] outline-none transition-colors placeholder:text-[#4A6A8A] focus:border-[#006DFF]"
          placeholder="john@company.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="company" className="text-sm font-medium text-[#FFFFFF]">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          className="border-2 border-[#1E3A5F] bg-[#112A46] px-4 py-3 text-sm text-[#FFFFFF] outline-none transition-colors placeholder:text-[#4A6A8A] focus:border-[#006DFF]"
          placeholder="Company Ltd"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="service" className="text-sm font-medium text-[#FFFFFF]">
          What are you interested in?
        </label>
        <select
          id="service"
          name="service"
          className="border-2 border-[#1E3A5F] bg-[#112A46] px-4 py-3 text-sm text-[#FFFFFF] outline-none transition-colors focus:border-[#006DFF]"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          <option value="managed-cloud">Managed Cloud</option>
          <option value="application-engineering">Application Engineering</option>
          <option value="data-ai">Artificial Intelligence & Data</option>
          <option value="managed-it">Managed IT Services</option>
          <option value="cyber-security">Cyber Security</option>
          <option value="professional-services">Professional Services</option>
          <option value="digital-advisory">Digital Advisory</option>
          <option value="other">Something Else</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-[#FFFFFF]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="resize-none border-2 border-[#1E3A5F] bg-[#112A46] px-4 py-3 text-sm text-[#FFFFFF] outline-none transition-colors placeholder:text-[#4A6A8A] focus:border-[#006DFF]"
          placeholder="Tell us about your project or challenge..."
        />
      </div>

      <button
        type="submit"
        className="group mt-2 flex w-full items-center justify-center gap-3 bg-[#006DFF] px-8 py-4 text-sm font-bold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#0058CC]"
      >
        SEND MESSAGE
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  )
}
