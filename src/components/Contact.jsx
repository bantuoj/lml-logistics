import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contact, socials } from '../data/content.js'
import { SectionHeading } from './ui.jsx'
import EnquiryForm from './EnquiryForm.jsx'
import Reveal from './Reveal.jsx'

const details = [
  { icon: Phone, label: 'Phone', value: contact.phoneDisplay, href: contact.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: contact.whatsappDisplay, href: contact.whatsappHref, external: true },
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: MapPin, label: 'Location', value: contact.location },
  { icon: Clock, label: 'Hours', value: contact.hours },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5 lg:gap-16">
        <Reveal className="flex flex-col gap-10 lg:col-span-2">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what needs moving."
            intro="Send an enquiry and we'll get back to you with a clear quotation. Prefer to talk? Call or WhatsApp us."
          />

          <ul className="flex flex-col gap-5">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-ink text-orange">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wider text-steel">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      className="font-medium text-ink underline-offset-4 hover:text-orange-deep hover:underline"
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-medium text-ink">{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-steel">Follow us</span>
            <ul className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex rounded-md border border-ink/15 px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  )
}
