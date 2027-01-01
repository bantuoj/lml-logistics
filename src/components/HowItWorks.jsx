import { steps } from '../data/content.js'
import { SectionHeading } from './ui.jsx'
import Reveal from './Reveal.jsx'

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Four simple steps from enquiry to delivery."
            align="center"
          />
        </Reveal>

        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-ink/15 lg:inset-x-[12.5%] lg:bottom-auto lg:top-6 lg:h-px lg:w-auto"
          />
          {steps.map(({ icon: Icon, title, description }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 110}
              className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center"
            >
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-orange ring-8 ring-paper">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="flex flex-col gap-1.5 pt-1 lg:pt-3">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange-deep">
                  Step {index + 1}
                </span>
                <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
                <p className="text-steel">{description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
