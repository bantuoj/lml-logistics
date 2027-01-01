import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/content.js'
import { SectionHeading } from './ui.jsx'
import Reveal from './Reveal.jsx'

export default function Services() {
  return (
    <section id="services" className="bg-mist py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Our Services"
            title="Delivery and moving solutions for every need."
            intro="From a single parcel to a full home relocation, we match the right vehicle and team to the job."
          />
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, index) => (
            <Reveal as="li" key={title} delay={(index % 3) * 90}>
              <a
                href="#contact"
                className="group flex h-full flex-col gap-6 rounded-lg border border-ink/5 bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-xl hover:shadow-ink/5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-md bg-ink text-orange transition-colors group-hover:bg-orange group-hover:text-ink">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-steel transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
                  <p className="text-sm leading-relaxed text-steel md:text-base">{description}</p>
                </div>
                <span className="sr-only">Request a quote for {title}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
