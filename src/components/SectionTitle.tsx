import type { ReactNode } from 'react'

type Props = { eyebrow?: string; title: ReactNode; centered?: boolean; light?: boolean }

export function SectionTitle({ eyebrow, title, centered = false, light = false }: Props) {
  return <div className={`${centered ? 'text-center' : ''} ${light ? 'text-white' : 'text-ink'}`}>
    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
    <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">{title}</h2>
    <span className={`mt-6 block h-px w-16 bg-gold ${centered ? 'mx-auto' : ''}`} />
  </div>
}
