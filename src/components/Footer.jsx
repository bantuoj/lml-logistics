import { contact, navLinks, socials } from '../data/content.js'
import { Wordmark } from './ui.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Wordmark />
          <p className="text-sm text-paper/60">Reliable Deliveries. On Time.</p>
          <p className="text-sm text-paper/60">{contact.location}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-orange">Quick links</h2>
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-paper/70 transition-colors hover:text-paper">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-orange">Contact</h2>
          <ul className="flex flex-col gap-2 text-sm text-paper/70">
            <li>
              <a href={contact.phoneHref} className="hover:text-paper">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-paper">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-orange">Follow us</h2>
          <ul className="flex flex-col gap-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className="text-sm text-paper/70 transition-colors hover:text-paper">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-paper/50 md:px-8">
          © {year} LML LOGISTICS. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
