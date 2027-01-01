import { asset, reasons } from '../data/content.js'
import { SectionHeading } from './ui.jsx'
import Reveal from './Reveal.jsx'

export default function WhyChoose() {
  return (
    <section id="why-lml" className="bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-5 lg:gap-16">
        <Reveal className="flex flex-col gap-8 lg:col-span-2">
          <SectionHeading
            tone="light"
            eyebrow="Why Choose LML?"
            title="A partner you can count on, today and tomorrow."
          />
          <img
            src={asset('images/house-moving.webp')}
            alt="Two LML movers loading wrapped furniture into a light truck"
            className="aspect-[3/2] w-full rounded-lg object-cover"
            loading="lazy"
            width="1536"
            height="1024"
          />
        </Reveal>

        <div className="flex flex-col gap-8 lg:col-span-3">
          <ul className="grid gap-px overflow-hidden rounded-lg bg-paper/10 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <Reveal as="li" key={title} delay={(index % 2) * 90} className="flex flex-col gap-3 bg-ink p-6 md:p-7">
                <Icon aria-hidden="true" className="size-6 text-orange" />
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-paper/65">{description}</p>
              </Reveal>
            ))}
          </ul>
          <p className="text-sm text-paper/55 text-pretty">
            Live tracking, automated SMS updates and integrated M-Pesa payments are part of our technology roadmap
            and are not yet available. We will announce them as they launch.
          </p>
        </div>
      </div>
    </section>
  )
}
