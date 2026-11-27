import { MessageCircle } from 'lucide-react'
import { contactLinks } from '../data/socialLinks'

export function WhatsAppButton() {
  return <a className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-lg transition hover:-translate-y-1 hover:bg-[#c0ad77] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold" href={contactLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp"><MessageCircle size={24} /></a>
}
