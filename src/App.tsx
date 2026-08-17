import { useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProposalBody from './components/ProposalBody'
import type { SegmentId } from './data/content'

const getClientName = () => {
  const value = new URLSearchParams(window.location.search).get('cliente')?.trim()
  return value ? value.slice(0, 80) : null
}

export default function App() {
  const clientName = useMemo(getClientName, [])
  const [activeSegment, setActiveSegment] = useState<SegmentId>('distribuicao')

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header clientName={clientName} />
      <main id="conteudo">
        <Hero
          clientName={clientName}
          activeSegment={activeSegment}
          onSegmentChange={setActiveSegment}
        />
        <ProposalBody
          clientName={clientName}
          activeSegment={activeSegment}
          onSegmentChange={setActiveSegment}
        />
      </main>
    </>
  )
}
