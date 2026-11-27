import { Instagram, ArrowUp, MessageCircle } from 'lucide-react'
import { navigation } from '../data/navigation'
import { contactLinks } from '../data/socialLinks'

export function Footer() {
  return <footer className="bg-[#0b1c31] text-white">
    <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div><img src="/images/logo-cathariny.webp" alt="Cathariny Kenthony — Advocacia e Consultoria Jurídica" className="mb-4 h-16 w-48 object-cover" /><p className="max-w-xs text-sm leading-7 text-white/60">Advocacia e Consultoria Jurídica<br />Atuação em todo o Brasil.</p></div>
      <div><h3 className="mb-4 text-xs uppercase tracking-[.2em] text-gold">Navegação</h3><div className="grid gap-3">{navigation.map((item) => <a key={item.href} className="text-sm text-white/70 hover:text-white" href={item.href}>{item.label}</a>)}</div></div>
      <div><h3 className="mb-4 text-xs uppercase tracking-[.2em] text-gold">Contato e redes</h3><div className="grid gap-3"><a className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white" href={contactLinks.instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> Instagram</a><a className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white" href={contactLinks.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a><a className="text-sm text-white/70 hover:text-white" href={contactLinks.oabInstagram} target="_blank" rel="noreferrer">OAB/PE no Instagram</a></div></div>
    </div>
    <div className="border-t border-white/10"><div className="container-shell flex flex-wrap items-center justify-between gap-4 py-5 text-xs text-white/45"><span>© {new Date().getFullYear()} Cathariny Kenthony. Todos os direitos reservados.</span><a href="#inicio" className="inline-flex items-center gap-2 hover:text-white"><ArrowUp size={14} /> Voltar ao topo</a></div></div>
  </footer>
}
