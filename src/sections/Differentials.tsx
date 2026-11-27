import { Globe2, BookOpenCheck, Landmark, HeartHandshake } from 'lucide-react'
import { SectionTitle } from '../components/SectionTitle'

const items = [
  { icon: Globe2, title: 'Atuação nacional', text: 'Atendimento em todo o território brasileiro.' },
  { icon: BookOpenCheck, title: 'Formação', text: 'Pós-graduação em Direito Civil e Processo Civil.' },
  { icon: Landmark, title: 'Participação institucional', text: 'Membra da Comissão de Direito de Família da OAB/PE.' },
  { icon: HeartHandshake, title: 'Ética e responsabilidade', text: 'Atuação com atenção, clareza e responsabilidade profissional.' },
]

export function Differentials() {
  return <section className="section-pad bg-white"><div className="container-shell"><div className="grid gap-10 md:grid-cols-[.75fr_1.25fr] md:gap-16"><div><SectionTitle eyebrow="Compromisso" title="Qualificação com responsabilidade." /><p className="mt-6 max-w-sm text-sm leading-7 text-muted">Uma prática profissional comprometida com a ética e com uma orientação jurídica atenta às necessidades de cada pessoa.</p></div><div className="grid gap-x-8 sm:grid-cols-2">{items.map(({ icon: Icon, title, text }) => <div key={title} className="border-t border-line py-6"><Icon className="mb-4 text-gold" size={22} strokeWidth={1.5} /><h3 className="font-display text-xl text-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div>)}</div></div></div></section>
}
