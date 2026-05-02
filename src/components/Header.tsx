import { useState, useEffect } from 'react'
import './Header.css'

const WHATSAPP_URL = 'https://wa.me/51912098084?text=Hola%20quiero%20información'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMenuToggle = () => setMenuOpen((v) => !v)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`} role="banner">
      <div className="container header__inner">
        {/* Logo */}
        <a href="/" className="header__logo" aria-label="Satuka – Inicio">
          <img
            src="/logo.png"
            alt="Satuka"
            width="60"
            height="60"
            fetchPriority="high"
          />
          <div className="header__logo-text">
            <span className="header__logo-name">Satuka</span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="header__nav" aria-label="Navegación principal">
          <a href="/" className="header__nav-link">Inicio</a>
          <a
            href="#servicios"
            className="header__nav-link"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Servicios
          </a>
          <a
            href="#productos"
            className="header__nav-link"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Productos
          </a>
          <a href={WHATSAPP_URL} className="header__nav-link" target="_blank" rel="noopener noreferrer">
            Contacto
          </a>
        </nav>

        {/* CTA */}
        <a
          href={WHATSAPP_URL}
          className="btn btn-primary header__cta"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar por WhatsApp"
        >
          Consultar por WhatsApp
        </a>

        {/* Hamburger */}
        <button
          className={`header__hamburger${menuOpen ? ' open' : ''}`}
          onClick={handleMenuToggle}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="header__mobile-nav"
          aria-label="Menú de navegación móvil"
        >
          <a href="/" className="header__mobile-link" onClick={closeMenu}>Inicio</a>
          <a
            href="#servicios"
            className="header__mobile-link"
            onClick={(e) => {
              closeMenu()
              e.preventDefault()
              document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Servicios
          </a>
          <a
            href="#productos"
            className="header__mobile-link"
            onClick={(e) => {
              closeMenu()
              e.preventDefault()
              document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Productos
          </a>
          <a
            href={WHATSAPP_URL}
            className="header__mobile-link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Contacto
          </a>
          <a
            href={WHATSAPP_URL}
            className="btn btn-primary header__mobile-cta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Consultar por WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}
