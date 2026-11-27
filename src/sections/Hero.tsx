import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { contactLinks } from '../data/socialLinks'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion ? false : { opacity: 0, x: 72 }
  const entranceTransition = (delay = 0) => ({ duration: reduceMotion ? 0 : .85, delay: reduceMotion ? 0 : delay, ease: [.22, 1, .36, 1] as const })

  return <section id="inicio" className="relative overflow-hidden bg-navy text-white">
    <img src="/images/logo-ck-marca-dagua.webp" alt="" aria-hidden="true" className="pointer-events-none absolute left-[44%] top-1/2 z-0 hidden w-[min(48vw,760px)] -translate-x-1/2 -translate-y-1/2 select-none opacity-[.35] md:block" />
    <div className="container-shell relative z-10 grid min-h-[calc(100svh-76px)] items-center gap-10 py-10 md:grid-cols-[1fr_.86fr] md:py-16">
      <motion.div initial={entrance} animate={{ opacity: 1, x: 0 }} transition={entranceTransition()} className="order-2 max-w-xl md:order-1">
        <p className="eyebrow mb-5">Advocacia e Consultoria Jurídica</p>
        <h1 className="font-display text-4xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">Compromisso, dedicação e <span className="text-gold">responsabilidade</span> na defesa dos seus direitos.</h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-white/70 sm:text-lg">Orientação jurídica responsável e individualizada, com atenção às particularidades de cada pessoa e situação.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a className="button button-gold" href={contactLinks.whatsapp} target="_blank" rel="noreferrer">Entre em contato <ArrowUpRight size={16} /></a><a className="button button-outline" href="#atuacao">Conheça minha atuação <ArrowDown size={16} /></a></div>
        <div className="mt-12 flex items-center gap-4 border-t border-white/15 pt-5 text-xs uppercase tracking-[.18em] text-white/55"><span className="h-px w-9 bg-gold" /> Atendimento em todo o Brasil</div>
      </motion.div>
      <motion.div initial={entrance} animate={{ opacity: 1, x: 0 }} transition={entranceTransition(.16)} className="relative order-1 mx-auto w-full max-w-[560px] md:order-2 md:-mb-16 md:self-end md:justify-self-end">
        <img src="/images/logo-ck-marca-dagua.webp" alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[95%] -translate-x-1/2 -translate-y-1/2 select-none opacity-15 md:hidden" />
        <img src="/images/cathariny-azul-final.png" alt="Advogada Cathariny Kenthony em traje azul, sentada com as pernas visíveis" fetchPriority="high" className="relative z-10 aspect-[4/5] w-full object-contain object-bottom md:-ml-[10%] md:w-[125%] md:max-w-none" />
      </motion.div>
    </div>
  </section>
}
