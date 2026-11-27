import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { QuickTest } from './sections/QuickTest'
import { PracticeAreas } from './sections/PracticeAreas'
import { Differentials } from './sections/Differentials'
import { Contact } from './sections/Contact'

export default function App() {
  return <><a href="#conteudo" className="skip-link">Pular para o conteúdo</a><Header /><main id="conteudo"><Hero /><About /><QuickTest /><PracticeAreas /><Differentials /><Contact /></main><Footer /><WhatsAppButton /></>
}
