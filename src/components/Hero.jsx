import { ArrowRight, MapPin } from 'lucide-react'
import { asset, fleet } from '../data/content.js'
import { ButtonLink } from './ui.jsx'

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <img
        src={asset('images/hero-fleet.webp')}
        alt="The LML LOGISTICS fleet: a white truck with trailer, a white Isuzu ELF light truck with green tarpaulin and an electric delivery motorcycle"
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
        fetchPriority="high"
        width="1600"
        height="900"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60 md:bg-linear-to-r md:from-ink/90 md:via-ink/60 md:to-ink/10" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-8 px-5 pb-12 pt-32 md:px-8 md:pt-40">
        <p className="flex items-center gap-2 text-sm font-medium text-paper/80">
          <MapPin aria-hidden="true" className="size-4 text-orange" />
          Nairobi, Kenya · Reliable Deliveries. On Time.
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-7xl">
          Moving Your Business Forward. <span className="text-orange">One Delivery at a Time.</span>
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-paper/80 text-pretty">
          Reliable, affordable and efficient logistics solutions for individuals and businesses across Nairobi and
          surrounding areas.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#contact" className="px-6 py-3.5 text-base">
            Book a Delivery
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <ButtonLink href="#services" variant="outlineLight" className="px-6 py-3.5 text-base">
            Explore Our Services
          </ButtonLink>
        </div>
      </div>

      <div className="border-t border-paper/15 bg-ink/70 backdrop-blur">
        <ul aria-label="Our fleet" className="mx-auto grid max-w-7xl grid-cols-1 px-5 sm:grid-cols-3 md:px-8">
          {fleet.map((vehicle) => (
            <li
              key={vehicle.name}
              className="flex flex-col gap-0.5 border-paper/15 py-4 not-last:border-b sm:border-b-0 sm:px-6 sm:first:pl-0 sm:not-last:border-r"
            >
              <span className="font-display text-sm font-semibold text-paper">{vehicle.name}</span>
              <span className="text-sm text-paper/60">{vehicle.use}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
