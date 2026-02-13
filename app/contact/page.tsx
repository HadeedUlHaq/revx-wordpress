import { Navbar } from "@/components/navbar"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        eyebrow="Get in touch"
        title="Let's start a conversation."
        subtitle="Whether you're looking for a specific service or just want to explore how we can help, we'd love to hear from you."
      />

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[95vw]">
          <div className="grid gap-16 lg:grid-cols-2">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
