import { ArrowRight, MessageCircle } from 'lucide-react'
import { contact } from '../data/content.js'
import { ButtonLink } from './ui.jsx'
import Reveal from './Reveal.jsx'

export default function CtaBanner() {
  return (
    <section aria-labelledby="cta-heading" className="bg-orange py-16 text-ink md:py-24">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="cta-heading" className="font-display text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Need Something Moved? Let&apos;s Get It There.
          </h2>
          <p className="max-w-2xl text-lg text-ink/80 text-pretty">
            Whether it&apos;s a single delivery, a business requirement or a house move, LML LOGISTICS is ready to help.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ButtonLink href="#contact" variant="dark" className="px-6 py-3.5 text-base">
            Request a Quote
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <ButtonLink
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlineDark"
            className="px-6 py-3.5 text-base"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Chat on WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
