import { useState } from 'react'
import { AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionTitle } from '../components/SectionTitle'
import { quickQuiz, type QuizAnswer } from '../data/quickQuiz'

export function QuickTest() {
  const [answers, setAnswers] = useState<Record<number, QuizAnswer>>({})
  const reduceMotion = useReducedMotion()

  return <section id="teste-rapido" className="section-pad bg-sand">
    <div className="container-shell">
      <SectionTitle eyebrow="Teste rápido" title={<>Mito ou <em className="not-italic text-gold">verdade?</em></>} centered />
      <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-7 text-muted">Muita gente deixa de buscar um direito por falta de informação. Toque na sua resposta.</p>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {quickQuiz.map((question, index) => {
          const chosen = answers[question.id]
          const correct = chosen === question.answer
          return <motion.article
            key={question.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .2 }}
            transition={{ duration: reduceMotion ? 0 : .45, delay: reduceMotion ? 0 : index * .08 }}
            className="flex flex-col border border-[#e0dbd0] bg-white p-6 sm:p-7"
          >
            <span className="text-[11px] font-semibold tracking-[.2em] text-gold">{String(question.id).padStart(2, '0')} <span className="text-[#c4bcac">/</span> MITO OU VERDADE</span>
            <h3 className="mt-5 min-h-24 font-display text-[1.35rem] leading-snug text-ink">“{question.statement}”</h3>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {(['Mito', 'Verdade'] as const).map((option) => {
                const isSelected = chosen === option
                const isAnswer = chosen && question.answer === option
                const isWrongPick = isSelected && option !== question.answer
                return <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setAnswers((current) => ({ ...current, [question.id]: option }))}
                  className={`min-h-12 border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    isAnswer ? 'border-gold bg-gold text-navy' : isWrongPick ? 'border-[#b66b6b] bg-[#fbf3f2] text-[#804040]' : 'border-line bg-white text-ink hover:border-gold hover:text-navy'
                  }`}
                >{option}</button>
              })}
            </div>

            {chosen && <div role="status" aria-live="polite" className={`mt-5 border-l-2 p-4 ${correct ? 'border-gold bg-[#faf8f2]' : 'border-[#b66b6b] bg-[#fbf7f6]'}`}>
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                {correct ? <CheckCircle2 size={17} className="text-gold" /> : <AlertCircle size={17} className="text-[#a35353]" />}
                {correct ? 'Isso mesmo!' : `A resposta é ${question.answer.toLowerCase()}.`}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{question.explanation}</p>
              <a className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-navy underline decoration-gold/70 underline-offset-4 hover:decoration-gold" href={question.sourceUrl} target="_blank" rel="noreferrer">
                {question.sourceLabel}<ExternalLink size={12} />
              </a>
            </div>}
          </motion.article>
        })}
      </div>
      <p className="mt-7 text-center text-xs leading-5 text-muted">Conteúdo informativo. Cada caso depende de suas próprias circunstâncias.</p>
    </div>
  </section>
}
