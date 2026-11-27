import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { SectionTitle } from '../components/SectionTitle'
import { contactLinks } from '../data/socialLinks'

export function Contact() {
  return <section id="contato" className="section-pad relative overflow-hidden bg-navy text-white"><div className="pointer-events-none absolute -right-24 -top-36 h-96 w-96 rounded-full border border-gold/15" /><div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-gold/15" /><div className="container-shell relative grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><SectionTitle eyebrow="Contato" title="Precisa de orientação jurídica?" light /><p className="mt-6 max-w-xl text-base leading-7 text-white/65">Entre em contato para conhecer as possibilidades de atendimento e esclarecer suas dúvidas.</p></div><a className="button button-gold w-full sm:w-auto" href={contactLinks.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Conversar pelo WhatsApp <ArrowUpRight size={16} /></a></div></section>
}
