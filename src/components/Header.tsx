import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import styles from './Header.module.css'

interface HeaderProps {
  clientName: string | null
}

export default function Header({ clientName }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  const message = clientName
    ? `Olá! Gostaria de conversar sobre a proposta comercial do Eligo para ${clientName}.`
    : 'Olá! Gostaria de conversar sobre a proposta comercial do Eligo.'
  const whatsappUrl = `https://wa.me/5551984849344?text=${encodeURIComponent(message)}`

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }

      if (event.key === 'Tab' && headerRef.current) {
        const focusable = Array.from(
          headerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        ).filter((element) => element.offsetParent !== null)
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${isOpen ? styles.open : ''}`}
    >
      <div className={`shell ${styles.inner}`}>
        <a className={styles.brand} href="#inicio" aria-label="Eligo — voltar ao início" onClick={closeMenu}>
          <img src="/assets/brand/eligo-logo-light.png" alt="Eligo" width="600" height="262" />
          <span className={styles.brandDivider} aria-hidden="true" />
          <span className={styles.brandText}>Proposta<br />comercial</span>
        </a>

        <button
          ref={toggleRef}
          className={styles.toggle}
          type="button"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          aria-controls="menu-principal"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav id="menu-principal" className={styles.nav} aria-label="Navegação principal">
          <a ref={firstLinkRef} href="#visao-unica" onClick={closeMenu}>Visão</a>
          <a href="#plataforma" onClick={closeMenu}>Plataforma</a>
          <a href="#segmentos" onClick={closeMenu}>Segmentos</a>
          <a href="#implantacao" onClick={closeMenu}>Implantação</a>
          <a
            className={styles.contact}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Falar com a Interattiva <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
