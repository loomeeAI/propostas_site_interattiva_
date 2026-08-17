import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ExternalLink, MessageCircle } from 'lucide-react'
import { gsap } from 'gsap'
import { dashboards, type DashboardId } from '../data/dashboards'
import { segmentContent, type SegmentId } from '../data/content'
import styles from './Hero.module.css'

interface HeroProps {
  clientName: string | null
  activeSegment: SegmentId
  onSegmentChange: (segment: SegmentId) => void
}

export default function Hero({ clientName, activeSegment, onSegmentChange }: HeroProps) {
  const [activeDashboard, setActiveDashboard] = useState<DashboardId>('vendas')
  const rootRef = useRef<HTMLElement>(null)
  const dashboardContentRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const hasChangedDashboard = useRef(false)

  const currentDashboard = useMemo(
    () => dashboards.find((dashboard) => dashboard.id === activeDashboard) ?? dashboards[0],
    [activeDashboard],
  )

  const message = clientName
    ? `Olá! Gostaria de continuar a proposta comercial do Eligo para ${clientName}.`
    : 'Olá! Gostaria de continuar a proposta comercial do Eligo.'
  const whatsappUrl = `https://wa.me/5551984849344?text=${encodeURIComponent(message)}`

  useEffect(() => {
    document.title = clientName
      ? `Proposta Eligo para ${clientName} | Interattiva Tecnologia`
      : 'Proposta comercial Eligo | Interattiva Tecnologia'
  }, [clientName])

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !rootRef.current) return

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-intro="meta"]', { autoAlpha: 0, y: 10, duration: 0.45 })
        .from('[data-intro="title"]', { autoAlpha: 0, y: 34, duration: 0.72 }, 0.12)
        .from('[data-intro="lead"]', { autoAlpha: 0, y: 18, duration: 0.55 }, 0.34)
        .from('[data-intro="actions"]', { autoAlpha: 0, y: 14, duration: 0.48 }, 0.5)
        .from('[data-intro="segments"]', { autoAlpha: 0, y: 14, duration: 0.48 }, 0.6)
        .from('[data-intro="product"]', { autoAlpha: 0, y: 26, scale: 0.985, duration: 0.75 }, 0.38)
        .from('[data-intro="continuity"]', { autoAlpha: 0, duration: 0.4 }, 0.9)
    }, rootRef)

    return () => context.revert()
  }, [])

  useLayoutEffect(() => {
    if (!hasChangedDashboard.current) {
      hasChangedDashboard.current = true
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !dashboardContentRef.current) return
    gsap.fromTo(
      dashboardContentRef.current,
      { autoAlpha: 0.42, y: 5 },
      { autoAlpha: 1, y: 0, duration: 0.16, ease: 'power2.out', overwrite: true },
    )
  }, [activeDashboard])

  const selectDashboard = (id: DashboardId, index: number) => {
    tabRefs.current[index]?.focus()
    if (id === activeDashboard) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !dashboardContentRef.current) {
      setActiveDashboard(id)
      return
    }

    gsap.killTweensOf(dashboardContentRef.current)
    gsap.to(dashboardContentRef.current, {
      autoAlpha: 0.42,
      y: -4,
      duration: 0.12,
      ease: 'power1.in',
      onComplete: () => setActiveDashboard(id),
    })
  }

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % dashboards.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + dashboards.length) % dashboards.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = dashboards.length - 1
    else return

    event.preventDefault()
    selectDashboard(dashboards[nextIndex].id, nextIndex)
  }

  return (
    <section ref={rootRef} className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={`shell ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={styles.meta} data-intro="meta">
            <span>Proposta comercial</span>
            <span className={styles.metaLine} aria-hidden="true" />
            <span>{clientName ? `Eligo × ${clientName}` : 'Interattiva Tecnologia'}</span>
          </p>

          <h1 id="hero-title" data-intro="title">
            Sua operação já produz dados. A Eligo os transforma em <em>direção.</em>
          </h1>

          <p className={styles.lead} data-intro="lead">
            CRM, vendas, compras, estoque, produção e financeiro conectados para converter informação dispersa em clareza, controle e decisões no ritmo da sua empresa.
          </p>

          <div className={styles.actions} data-intro="actions">
            <a className={styles.primaryAction} href="#visao-unica">
              Conhecer a proposta <ArrowDown aria-hidden="true" />
            </a>
            <a
              className={styles.secondaryAction}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" /> WhatsApp
            </a>
          </div>

          <div className={styles.segments} data-intro="segments">
            <div className={styles.segmentHeader}>
              <span className={styles.technicalLabel}>Operação em contexto</span>
              <div className={styles.segmentButtons} role="group" aria-label="Selecione o perfil da operação">
                {(Object.keys(segmentContent) as SegmentId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={activeSegment === id ? styles.activeSegment : ''}
                    aria-pressed={activeSegment === id}
                    onClick={() => onSegmentChange(id)}
                  >
                    <span aria-hidden="true">&gt;</span> {segmentContent[id].label}
                  </button>
                ))}
              </div>
            </div>
            <p aria-live="polite">{segmentContent[activeSegment].eyebrow}: {segmentContent[activeSegment].text}</p>
          </div>
        </div>

        <div className={styles.product} id="produto" data-intro="product">
          <div ref={dashboardContentRef} className={styles.dashboardContent}>
            <div className={styles.productMeta}>
              <div>
                <span className={styles.technicalLabel}>Eligo / visão gerencial</span>
                <strong>{currentDashboard.title}</strong>
              </div>
              <span className={styles.counter} aria-hidden="true">
                0{dashboards.findIndex((item) => item.id === activeDashboard) + 1} / 04
              </span>
            </div>

            <div
              className={styles.frame}
              id="dashboard-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeDashboard}`}
            >
              <div className={styles.frameTop} aria-hidden="true">
                <span className={styles.frameStatus}><i /> Sistema integrado</span>
                <span>Dados demonstrativos</span>
              </div>

              <figure className={styles.figure}>
                <div className={styles.imageStage}>
                  <img
                    key={currentDashboard.id}
                    src={currentDashboard.src}
                    alt={currentDashboard.alt}
                    width={currentDashboard.width}
                    height={currentDashboard.height}
                    fetchPriority={currentDashboard.id === 'vendas' ? 'high' : 'auto'}
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span>{currentDashboard.eyebrow}</span>
                  <p>{currentDashboard.caption}</p>
                  <a href={currentDashboard.src} target="_blank" rel="noopener noreferrer">
                    Ver em tamanho integral <ExternalLink aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className={styles.tabs} role="tablist" aria-label="Dashboards do Eligo">
            {dashboards.map((dashboard, index) => (
              <button
                key={dashboard.id}
                ref={(element) => { tabRefs.current[index] = element }}
                type="button"
                role="tab"
                id={`tab-${dashboard.id}`}
                aria-selected={activeDashboard === dashboard.id}
                aria-controls="dashboard-panel"
                tabIndex={activeDashboard === dashboard.id ? 0 : -1}
                className={activeDashboard === dashboard.id ? styles.activeTab : ''}
                onClick={() => selectDashboard(dashboard.id, index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span>0{index + 1}</span>{dashboard.label}
              </button>
            ))}
          </div>
        </div>

        <a className={styles.continuity} href="#visao-unica" data-intro="continuity">
          <span>Continue explorando</span>
          <i aria-hidden="true" />
          <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
