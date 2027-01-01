import { MessageCircle } from 'lucide-react'
import { contact } from '../data/content.js'

export default function WhatsAppButton() {
  return (
    <a
      href={contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with LML Logistics on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-orange p-4 font-semibold text-ink shadow-lg shadow-ink/30 ring-1 ring-ink/10 transition-colors hover:bg-orange-deep sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <MessageCircle className="size-6 sm:size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}
