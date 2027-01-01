import {
  Package,
  Building2,
  Sofa,
  CalendarClock,
  Timer,
  Warehouse,
  MessageSquareText,
  FileText,
  CalendarCheck,
  Truck,
  Clock,
  Receipt,
  BatteryCharging,
  Headset,
  SlidersHorizontal,
  Cpu,
} from 'lucide-react'

export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const contact = {
  phoneDisplay: '+254 722 172 126',
  phoneHref: 'tel:+254722172126',
  whatsappDisplay: '+254 722 172 126',
  whatsappHref:
    'https://wa.me/254722172126?text=' +
    encodeURIComponent('Hello LML LOGISTICS, I would like to request a delivery quote.'),
  email: 'hello@lmllogistics.co.ke',
  location: 'Nairobi, Kenya',
  hours: 'Mon – Sat, 7:00 AM – 7:00 PM',
}

// PLACEHOLDER SOCIAL LINKS — replace "#" with real profile URLs.
export const socials = [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: 'https://www.instagram.com/lml.logistics' },
  { label: 'LinkedIn', href: '#' },
  { label: 'TikTok', href: '#' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Contact', href: '#contact' },
]

export const fleet = [
  { name: 'Truck & Trailer', use: 'Bulk & business loads' },
  { name: 'Isuzu ELF Light Truck', use: 'House moves & mid-size cargo' },
  { name: 'Electric Motorcycle', use: 'Fast last-mile parcels' },
]

export const services = [
  {
    icon: Package,
    title: 'Last-Mile Deliveries',
    description: 'Reliable deliveries for businesses, online retailers and individuals.',
  },
  {
    icon: Building2,
    title: 'Business & Corporate Logistics',
    description: 'Delivery solutions for businesses that need dependable transportation support.',
  },
  {
    icon: Sofa,
    title: 'House Moving',
    description: 'Moving assistance, packing, wrapping, transportation and offloading.',
  },
  {
    icon: CalendarClock,
    title: 'Scheduled Deliveries',
    description: 'Planned delivery services for recurring and time-sensitive customer needs.',
  },
  {
    icon: Timer,
    title: 'Same-Day Deliveries',
    description: 'On-demand delivery services, subject to availability and operational coverage.',
  },
  {
    icon: Warehouse,
    title: 'Warehouse & Distribution Support',
    description: 'Logistics support for businesses managing goods and distribution.',
  },
]

export const steps = [
  { icon: MessageSquareText, title: 'Make an Enquiry', description: 'Tell us what needs to be delivered.' },
  { icon: FileText, title: 'Get a Quote', description: 'We assess your requirements and provide a quotation.' },
  { icon: CalendarCheck, title: 'Confirm Your Booking', description: 'Agree on the delivery details and schedule.' },
  { icon: Truck, title: 'We Deliver', description: 'Our team handles transportation and delivery.' },
]

export const reasons = [
  { icon: Clock, title: 'Reliable and timely service', description: 'We plan every job around agreed pickup and drop-off times.' },
  { icon: Receipt, title: 'Affordable, transparent quotes', description: 'Clear pricing agreed upfront, with no surprise charges.' },
  { icon: BatteryCharging, title: 'Electric-first ambitions', description: 'Growing a cleaner last-mile fleet, starting with electric motorcycles.' },
  { icon: Headset, title: 'Customer-focused communication', description: 'A real person keeps you informed from enquiry to delivery.' },
  { icon: SlidersHorizontal, title: 'Flexible delivery solutions', description: 'From one parcel to a full house move, we fit the job to you.' },
  { icon: Cpu, title: 'Technology-driven vision', description: 'Building towards smarter, more predictable logistics for Nairobi.' },
]

export const serviceOptions = services.map((service) => service.title)
