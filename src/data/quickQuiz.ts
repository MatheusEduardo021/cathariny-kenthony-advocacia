export type QuizAnswer = 'Mito' | 'Verdade'

export type QuizQuestion = {
  id: number
  statement: string
  answer: QuizAnswer
  explanation: string
  sourceLabel: string
  sourceUrl: string
}

export const quickQuiz: QuizQuestion[] = [
  {
    id: 1,
    statement: 'A pensão alimentícia acaba automaticamente quando o filho faz 18 anos.',
    answer: 'Mito',
    explanation: 'A maioridade, por si só, não encerra a pensão. O cancelamento depende de decisão judicial, com oportunidade de manifestação da outra parte.',
    sourceLabel: 'Súmula 358 do STJ',
    sourceUrl: 'https://scon.stj.jus.br/SCON/sumstj/doc.jsp?b=SUMU&h=true&i=319&l=100&ordenacao=-%40NUM&p=false&tipo=SUMULA',
  },
  {
    id: 2,
    statement: 'Quem está desempregado não precisa pagar pensão.',
    answer: 'Mito',
    explanation: 'O desemprego não cancela automaticamente a obrigação. A alteração da renda pode justificar um pedido de revisão, conforme as circunstâncias e os parâmetros definidos no caso.',
    sourceLabel: 'Entendimento do STJ sobre desemprego',
    sourceUrl: 'https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/07082026-Juiz-pode-fixar-percentual-do-salario-minimo-como-valor-da-pensao-para-o-caso-de-desemprego-do-alimentante.aspx',
  },
  {
    id: 3,
    statement: 'O casal pode definir as regras dos bens antes do casamento, com um pacto antenupcial.',
    answer: 'Verdade',
    explanation: 'O pacto permite escolher o regime de bens antes do casamento. Ele deve ser feito por escritura pública e só produz efeitos após a celebração do casamento.',
    sourceLabel: 'Código Civil, arts. 1.639 e 1.653',
    sourceUrl: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
  },
]
