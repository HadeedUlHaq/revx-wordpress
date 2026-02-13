import { Mail, Phone, MapPin } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-12">
      <div>
        <h3 className="text-2xl font-bold tracking-tight text-[#FFFFFF]">
          Other ways to get in touch
        </h3>
        <p className="mt-4 text-[#8DA1B9]">
          We{"'"}re based in Central London and support clients globally. Drop us a line, give us a
          call, or come say hello.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#1E3A5F] bg-[#112A46]">
            <Mail className="h-5 w-5 text-[#006DFF]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#8DA1B9]">Email</p>
            <a
              href="mailto:hello@revxsolutions.com"
              className="text-lg font-bold text-[#FFFFFF] transition-colors hover:text-[#006DFF]"
            >
              hello@revxsolutions.com
            </a>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#1E3A5F] bg-[#112A46]">
            <Phone className="h-5 w-5 text-[#006DFF]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#8DA1B9]">Phone</p>
            <a
              href="tel:+442073330760"
              className="text-lg font-bold text-[#FFFFFF] transition-colors hover:text-[#006DFF]"
            >
              +44 (0) 207 333 0760
            </a>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#1E3A5F] bg-[#112A46]">
            <MapPin className="h-5 w-5 text-[#006DFF]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#8DA1B9]">Location</p>
            <p className="text-lg font-bold text-[#FFFFFF]">Central London, UK</p>
          </div>
        </div>
      </div>

      {/* Hours */}
      <div className="border-2 border-[#1E3A5F] bg-[#112A46] p-8">
        <h4 className="text-lg font-bold text-[#FFFFFF]">Business Hours</h4>
        <div className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#8DA1B9]">Monday {"\u2013"} Friday</span>
            <span className="font-medium text-[#FFFFFF]">9:00 AM {"\u2013"} 6:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8DA1B9]">Support Desk</span>
            <span className="font-medium text-[#006DFF]">24/7</span>
          </div>
        </div>
      </div>
    </div>
  )
}
