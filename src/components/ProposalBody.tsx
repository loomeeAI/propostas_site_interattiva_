import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ExternalLink, Mail, MessageCircle } from 'lucide-react'
import {
  clients,
  implementationSteps,
  platformModules,
  segmentContent,
  type ModuleId,
  type SegmentId,
} from '../data/content'
import styles from './ProposalBody.module.css'

interface ProposalBodyProps {
  clientName: string | null
  activeSegment: SegmentId
  onSegmentChange: (segment: SegmentId) => void
}

const operationFlows = ['Comercial', 'Compras', 'Estoque', 'Produção', 'Projetos', 'Financeiro']

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ProposalBody({ clientName, activeSegment, onSegmentChange }: ProposalBodyProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trustRef = useRef<HTMLElement>(null)
  const moduleRefs = useRef<Record<string, HTMLElement | null>>({})
  const [activeModule, setActiveModule] = useState<ModuleId>('crm')
  const [activeImplementation, setActiveImplementation] = useState(0)
  const [isTrustVisible, setIsTrustVisible] = useState(false)

  const currentModule = useMemo(
    () => platformModules.find((module) => module.id === activeModule) ?? platformModules[0],
    [activeModule],
  )

  const currentImplementation = implementationSteps[activeImplementation]

  const whatsappMessage = clientName
    ? `Olá! Gostaria de conversar sobre a proposta comercial do Eligo para ${clientName}.`
    : 'Olá! Gostaria de conversar sobre a proposta comercial do Eligo.'
  const whatsappUrl = `https://wa.me/5551984849344?text=${encodeURIComponent(whatsappMessage)}`

  useEffect(() => {
    if (!rootRef.current) return
    const elements = Array.from(rootRef.current.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      elements.forEach((element) => { element.dataset.visible = 'true' })
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          ;(entry.target as HTMLElement).dataset.visible = 'true'
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!trustRef.current || !('IntersectionObserver' in window)) {
      setIsTrustVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsTrustVisible(entry.isIntersecting)
    }, { threshold: 0.04 })

    observer.observe(trustRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const chapters = platformModules
      .map((module) => moduleRefs.current[module.id])
      .filter((chapter): chapter is HTMLElement => Boolean(chapter))

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveModule((visible.target as HTMLElement).dataset.module as ModuleId)
    }, { threshold: [0.35, 0.55, 0.75], rootMargin: '-22% 0px -38% 0px' })

    chapters.forEach((chapter) => observer.observe(chapter))
    return () => observer.disconnect()
  }, [])

  const goToModule = (moduleId: ModuleId, index: number) => {
    setActiveModule(moduleId)
    moduleRefs.current[moduleId]?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: window.innerWidth > 980 ? 'center' : 'start',
    })
    document.getElementById(`module-index-${index}`)?.focus({ preventScroll: true })
  }

  const onModuleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % platformModules.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + platformModules.length) % platformModules.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = platformModules.length - 1
    else return
    event.preventDefault()
    goToModule(platformModules[nextIndex].id, nextIndex)
  }

  const selectImplementation = (index: number) => {
    setActiveImplementation(index)
    document.getElementById(`implementation-tab-${index}`)?.focus()
  }

  const onImplementationKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % implementationSteps.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + implementationSteps.length) % implementationSteps.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = implementationSteps.length - 1
    else return
    event.preventDefault()
    selectImplementation(nextIndex)
  }

  return (
    <div ref={rootRef} className={styles.body}>
      <section className={styles.vision} id="visao-unica" aria-labelledby="vision-title">
        <div className="shell">
          <div className={styles.sectionIntro} data-reveal>
            <p className={styles.eyebrow}><span>01</span> Visão única</p>
            <h2 id="vision-title">Não falta informação. Falta uma visão única da operação.</h2>
            <p>Dados de diferentes áreas ganham continuidade quando passam a acompanhar o mesmo fluxo operacional.</p>
          </div>

          <div className={styles.convergence} data-reveal aria-label="Áreas da operação convergindo para a Eligo">
            <div className={styles.flowList}>
              {operationFlows.map((flow, index) => (
                <div
                  className={styles.flowRow}
                  key={flow}
                  style={{ '--flow-delay': `${index * 70 + 180}ms` } as React.CSSProperties}
                >
                  <span>{flow}</span>
                  <i aria-hidden="true" />
                  <b aria-hidden="true">&gt;</b>
                </div>
              ))}
            </div>
            <div className={styles.convergenceRail} aria-hidden="true"><i /></div>
            <div className={styles.eligoNode}>
              <span>Uma visão integrada</span>
              <strong>eligo<span>&gt;</span></strong>
              <p>Informação acompanhando a operação em cada etapa.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.platform} id="plataforma" aria-labelledby="platform-title">
        <div className={`shell ${styles.platformHeader}`} data-reveal>
          <p className={styles.eyebrow}><span>02</span> Plataforma integrada</p>
          <h2 id="platform-title">Uma plataforma. Todas as decisões conectadas.</h2>
          <p>Do relacionamento comercial ao resultado gerencial, módulos conectados à mesma operação.</p>
        </div>

        <div className={`shell ${styles.platformGrid}`}>
          <nav className={styles.moduleIndex} aria-label="Índice de módulos">
            <span className={styles.indexLabel}>Módulos / 07</span>
            {platformModules.map((module, index) => (
              <button
                key={module.id}
                id={`module-index-${index}`}
                type="button"
                className={activeModule === module.id ? styles.moduleIndexActive : ''}
                aria-current={activeModule === module.id ? 'true' : undefined}
                onClick={() => goToModule(module.id, index)}
                onKeyDown={(event) => onModuleKeyDown(event, index)}
              >
                <span>{module.number}</span>{module.title}
              </button>
            ))}
          </nav>

          <div className={styles.moduleChapters}>
            {platformModules.map((module) => (
              <article
                key={module.id}
                ref={(element) => { moduleRefs.current[module.id] = element }}
                className={styles.moduleChapter}
                data-module={module.id}
                data-reveal
              >
                <div className={styles.moduleChapterHeading}>
                  <span>{module.number} / {module.category}</span>
                  <h3>{module.title}</h3>
                </div>
                <p>{module.description}</p>
                <ul>
                  {module.details.map((detail) => <li key={detail}><span>&gt;</span>{detail}</li>)}
                </ul>
                {module.image && (
                  <figure className={styles.mobileModuleVisual}>
                    <img
                      src={module.image.src}
                      alt={module.image.alt}
                      width={module.image.width}
                      height={module.image.height}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>Dados demonstrativos</figcaption>
                  </figure>
                )}
              </article>
            ))}
          </div>

          <aside className={styles.moduleVisual} aria-live="polite">
            <div className={styles.visualHeader}>
              <span>{currentModule.category} / {currentModule.number}</span>
              <strong>{currentModule.title}</strong>
            </div>
            {currentModule.image ? (
              <figure key={currentModule.id} className={styles.moduleImage}>
                <div>
                  <img
                    src={currentModule.image.src}
                    alt={currentModule.image.alt}
                    width={currentModule.image.width}
                    height={currentModule.image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>Visual gerencial / dados demonstrativos</figcaption>
              </figure>
            ) : (
              <div key={currentModule.id} className={styles.moduleSchematic} aria-hidden="true">
                <span>Eligo / {currentModule.category}</span>
                {currentModule.details.map((detail, index) => (
                  <div key={detail}><b>0{index + 1}</b><i />{detail}</div>
                ))}
                <strong>Processo conectado <em>&gt;</em></strong>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className={styles.segments} id="segmentos" aria-labelledby="segments-title">
        <div className={`shell ${styles.segmentsLayout}`}>
          <div className={styles.sectionIntroDark} data-reveal>
            <p className={styles.eyebrow}><span>03</span> Segmentos</p>
            <h2 id="segments-title">Operações diferentes. A mesma necessidade de controle.</h2>
            <p>A Eligo acompanha contextos distintos sem perder a continuidade entre áreas e decisões.</p>
          </div>

          <div className={styles.segmentExperience} data-reveal>
            <div className={styles.segmentTabs} role="group" aria-label="Selecione o segmento">
              {(Object.keys(segmentContent) as SegmentId[]).map((segment) => (
                <button
                  type="button"
                  key={segment}
                  className={activeSegment === segment ? styles.segmentTabActive : ''}
                  aria-pressed={activeSegment === segment}
                  onClick={() => onSegmentChange(segment)}
                >
                  <span>&gt;</span>{segmentContent[segment].label}
                </button>
              ))}
            </div>

            <div className={styles.segmentDetail} key={activeSegment}>
              <span>{segmentContent[activeSegment].eyebrow}</span>
              <p>{segmentContent[activeSegment].text}</p>
              <ol>
                {segmentContent[activeSegment].steps.map((step, index) => (
                  <li key={step}>
                    <span>0{index + 1}</span>
                    <i aria-hidden="true" />
                    <strong>{step}</strong>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section ref={trustRef} className={styles.trust} id="confianca" aria-labelledby="trust-title">
        <div className={`shell ${styles.trustIntro}`}>
          <div className={styles.trustCopy} data-reveal>
            <p className={styles.eyebrow}><span>04</span> Confiança</p>
            <h2 id="trust-title">Tecnologia que já faz parte de operações reais.</h2>
            <p>Empresas de distribuição, indústria, serviços e operações especializadas utilizam soluções Eligo.</p>
          </div>
        </div>

        <div className={styles.marqueeSurface} data-reveal>
          <span className={styles.progressDetail} aria-hidden="true" />
          <div
            className={styles.marqueeViewport}
            tabIndex={0}
            aria-label="Faixa contínua de clientes Eligo"
          >
            <div className={`${styles.marqueeTrack} ${isTrustVisible ? '' : styles.marqueePaused}`}>
              {[false, true].map((isDuplicate) => (
                <ul
                  key={isDuplicate ? 'duplicate' : 'primary'}
                  className={styles.marqueeGroup}
                  aria-label={isDuplicate ? undefined : 'Clientes Eligo'}
                  aria-hidden={isDuplicate ? 'true' : undefined}
                >
                  {clients.map((client) => (
                    <li
                      key={`${isDuplicate ? 'duplicate' : 'primary'}-${client.id}`}
                      className={client.darkBase ? styles.logoDarkBase : undefined}
                      style={{
                        '--logo-width': `${client.opticalWidth}px`,
                        '--logo-height': `${client.opticalHeight}px`,
                      } as React.CSSProperties}
                    >
                      <span>
                        <img
                          src={client.src}
                          alt={isDuplicate ? '' : client.alt}
                          width={client.width}
                          height={client.height}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.implementation} id="implantacao" aria-labelledby="implementation-title">
        <div className="shell">
          <div className={styles.sectionIntro} data-reveal>
            <p className={styles.eyebrow}><span>05</span> Implantação</p>
            <h2 id="implementation-title">Tecnologia que entra em operação com método.</h2>
            <p>O projeto começa no entendimento da operação e evolui conforme novos objetivos.</p>
          </div>

          <div className={styles.implementationShell} data-reveal>
            <div className={styles.implementationNav} role="tablist" aria-label="Etapas da implantação">
              {implementationSteps.map((step, index) => (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  id={`implementation-tab-${index}`}
                  aria-selected={activeImplementation === index}
                  aria-controls="implementation-panel"
                  tabIndex={activeImplementation === index ? 0 : -1}
                  className={activeImplementation === index ? styles.implementationActive : ''}
                  onClick={() => selectImplementation(index)}
                  onKeyDown={(event) => onImplementationKeyDown(event, index)}
                >
                  <span>&gt; {step.number}</span>
                  <strong>{step.title}</strong>
                </button>
              ))}
            </div>

            <article
              className={styles.implementationDetail}
              id="implementation-panel"
              role="tabpanel"
              aria-labelledby={`implementation-tab-${activeImplementation}`}
              key={currentImplementation.number}
            >
              <span>Etapa {activeImplementation + 1} de {implementationSteps.length}</span>
              <strong>{currentImplementation.number}</strong>
              <div>
                <h3>{currentImplementation.title}</h3>
                <p>{currentImplementation.text}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.closing} id="contato" aria-labelledby="closing-title">
        <div className={styles.closingGrid} aria-hidden="true" />
        <div className={`shell ${styles.closingLayout}`}>
          <div className={styles.closingCopy} data-reveal>
            <p className={styles.eyebrow}>
              <span>06</span> Próximo passo{clientName ? ` / Proposta para ${clientName}` : ''}
            </p>
            <h2 id="closing-title">Sua empresa já produz os dados. Vamos transformá-los em <em>direção?</em></h2>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.closingCta}>
              Continuar pelo WhatsApp <ArrowRight aria-hidden="true" />
            </a>
          </div>

          <address className={styles.contactDetails} data-reveal>
            <a href="mailto:comercial@interattivatecnologia.com.br">
              <Mail aria-hidden="true" />
              <span>E-mail<strong>comercial@interattivatecnologia.com.br</strong></span>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              <span>WhatsApp<strong>(51) 98484-9344</strong></span>
            </a>
            <a href="https://interattivatecnologia.com.br" target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden="true" />
              <span>Site<strong>interattivatecnologia.com.br</strong></span>
            </a>
          </address>
        </div>

        <footer className={`shell ${styles.footer}`}>
          <div>
            <span className={styles.footerLogo}><img src="/assets/brand/eligo-logo-light.png" alt="Eligo" width="600" height="262" /></span>
            <span>Interattiva Tecnologia</span>
          </div>
          <p>Eligo <span>&gt;</span> clareza, controle e direção.</p>
          <a href="#inicio">Voltar ao início</a>
        </footer>
      </section>
    </div>
  )
}
