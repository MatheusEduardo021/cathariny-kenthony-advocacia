import { motion } from 'framer-motion'
import { Scale, UsersRound, ArrowUpRight } from 'lucide-react'
import { SectionTitle } from '../components/SectionTitle'
import { practiceAreas } from '../data/practiceAreas'

export function PracticeAreas() {
  return <section id="atuacao" className="section-pad bg-sand"><div className="container-shell"><SectionTitle eyebrow="Atuação" title="Áreas de atuação." centered />
    <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-7 text-muted">Referências iniciais em Direito Civil e Direito de Família. Entre em contato para conhecer as possibilidades de atendimento.</p>
    <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">{practiceAreas.map((area, index) => { const Icon = area.icon === 'scale' ? Scale : UsersRound; return <motion.article key={area.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="group border border-[#ded8ca] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-gold sm:p-9"><div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center border border-gold/60 text-gold"><Icon size={21} strokeWidth={1.5} /></span><ArrowUpRight size={18} className="text-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" /></div><h3 className="mt-7 font-display text-2xl text-ink">{area.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{area.description}</p></motion.article> })}</div>
    <p className="mt-7 text-center text-xs text-muted">Os serviços jurídicos específicos podem ser confirmados diretamente com a profissional.</p>
  </div></section>
}
