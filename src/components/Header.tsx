import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data/navigation'
import { contactLinks } from '../data/socialLinks'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const sections = navigation.map(({ href }) => document.querySelector(href)).filter((section): section is Element => section !== null)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target.id) setActive(visible.target.id)
    }, { rootMargin: '-20% 0px -60% 0px', threshold: [0, .15, .4, .7] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const linkClass = (href: string) => `nav-link ${active === href.slice(1) ? 'is-active' : ''}`
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur-md">
    <div className="container-shell flex h-[76px] items-center justify-between">
      <a href="#inicio" aria-label="Cathariny Kenthony, início" className="flex h-14 w-[72px] items-center">
        <img src="/images/monograma-ck.webp" alt="Monograma dourado CK de Cathariny Kenthony" className="h-12 w-[68px] object-contain" />
      </a>
      <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
        {navigation.map((item) => <a key={item.href} className={linkClass(item.href)} aria-current={active === item.href.slice(1) ? 'location' : undefined} href={item.href}>{item.label}</a>)}
        <a className="button button-outline !min-h-10 !px-5 !py-2" href={contactLinks.whatsapp} target="_blank" rel="noreferrer">Fale comigo</a>
      </nav>
      <button className="rounded p-2 text-white md:hidden" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </div>
    {open && <nav aria-label="Navegação móvel" className="border-t border-white/10 bg-navy px-6 pb-6 md:hidden">
      {navigation.map((item) => <a key={item.href} className={`block border-b border-white/10 py-4 text-sm ${active === item.href.slice(1) ? 'text-gold' : 'text-white'}`} aria-current={active === item.href.slice(1) ? 'location' : undefined} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
      <a className="button button-gold mt-5 w-full" href={contactLinks.whatsapp} target="_blank" rel="noreferrer">Fale comigo</a>
    </nav>}
  </header>
}
