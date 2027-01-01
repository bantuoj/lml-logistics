import { BatteryCharging, Route, Users } from 'lucide-react'
import { asset } from '../data/content.js'
import { SectionHeading } from './ui.jsx'
import Reveal from './Reveal.jsx'

const pillars = [
  { icon: Route, title: 'Efficient transportation', text: 'The right vehicle and route for every job.' },
  { icon: Users, title: 'Customer-focused service', text: 'Clear communication from start to finish.' },
]

export default function About() {
  return (
    <section id="about" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <img
            src={asset('images/about-delivery.webp')}
            alt="An LML rider handing a parcel to a shop owner in Nairobi"
            className="aspect-[4/5] w-full rounded-lg object-cover"
            loading="lazy"
            width="1024"
            height="1280"
          />
          <div className="absolute -bottom-6 right-4 flex max-w-64 items-start gap-3 rounded-lg bg-ink p-5 text-paper shadow-xl md:-right-6">
            <BatteryCharging aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-orange" />
            <p className="text-sm leading-relaxed">
              <span className="font-display font-semibold">Electric-first.</span>{' '}
              <span className="text-paper/70">Building a cleaner last-mile network for Nairobi.</span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-8">
          <SectionHeading eyebrow="About Us" title="Logistics Built Around Reliability." />
          <div className="flex flex-col gap-4 text-base text-steel md:text-lg">
            <p className="text-pretty">
              LML LOGISTICS is a growing Nairobi logistics business focused on dependable delivery and moving
              solutions for individuals, online sellers and businesses.
            </p>
            <p className="text-pretty">
              We combine efficient transportation, practical technology and customer-focused service to make every
              delivery more predictable and more convenient.
            </p>
            <p className="text-pretty">
              Our ambition is to build an <strong className="font-semibold text-ink">electric-first, technology-enabled</strong>{' '}
              last-mile delivery network that keeps Nairobi moving.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3 rounded-lg border border-ink/10 p-5">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-orange-deep" />
                <div className="flex flex-col gap-1">
                  <span className="font-display font-semibold text-ink">{title}</span>
                  <span className="text-sm text-steel">{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
