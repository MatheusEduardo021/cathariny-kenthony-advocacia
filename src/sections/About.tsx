import { motion } from 'framer-motion'
import { SectionTitle } from '../components/SectionTitle'

const credentials = ['Advogada', 'Atuação em todo o Brasil', 'Pós-graduação em Direito Civil e Processo Civil', 'Membra da Comissão de Direito de Família da OAB/PE']

export function About() {
  return <section id="sobre" className="section-pad bg-white"><div className="container-shell grid items-center gap-12 md:grid-cols-[.88fr_1fr] md:gap-20">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} className="relative mx-auto w-full max-w-[440px]"><div className="absolute -bottom-4 -left-4 h-[85%] w-[86%] bg-sand" /><img src="/images/cathariny-branca.webp" alt="Advogada Cathariny Kenthony em retrato profissional" loading="lazy" className="relative aspect-[4/5] w-[92%] object-cover object-top" /></motion.div>
    <div><SectionTitle eyebrow="Sobre" title="Conheça Cathariny Kenthony." /><p className="mt-7 max-w-xl text-base leading-8 text-muted">Uma atuação jurídica pautada pela responsabilidade, pela escuta atenta e pelo compromisso com cada caso. O atendimento considera as particularidades de cada pessoa, com clareza ao longo da orientação.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">{credentials.map((item) => <li key={item} className="flex items-start gap-3 border-t border-line pt-4 text-sm leading-6 text-ink"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" /><span>{item}</span></li>)}</ul><p className="mt-7 text-xs leading-5 text-muted">Apresentação institucional. Informações profissionais conforme dados fornecidos.</p></div>
  </div></section>
}
