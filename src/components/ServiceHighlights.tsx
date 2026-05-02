import './ServiceHighlights.css'

const WA_SOFTWARE =
  'https://wa.me/51912098084?text=Hola%2C+necesito+informaci%C3%B3n+sobre+software+o+licencias.+%C2%BFQu%C3%A9+opciones+tienen%3F'
const WA_SEGUIDORES =
  'https://wa.me/51912098084?text=Hola%2C+quiero+informaci%C3%B3n+sobre+seguidores+o+servicios+para+redes+sociales.+%C2%BFQu%C3%A9+tienen%3F'

const SERVICES = [
  {
    id: 'streaming',
    icon: <IconPlay />,
    title: 'Streaming y Plataformas',
    description:
      'Netflix, Disney+, HBO Max, Spotify, YouTube Premium y muchas más. Elige tu plataforma favorita y la activamos hoy mismo.',
    color: 'var(--color-primary)',
    colorBg: 'rgba(233, 30, 140, 0.08)',
    ctaText: 'Ver catálogo',
    ctaHref: '#catalogo',
    external: false,
  },
  {
    id: 'software',
    icon: <IconMonitor />,
    title: 'Software y Licencias',
    description:
      'Office, Windows, antivirus y herramientas para tu PC o negocio. Licencias originales con activación guiada paso a paso.',
    color: 'var(--color-secondary)',
    colorBg: 'rgba(0, 188, 212, 0.08)',
    ctaText: 'Consultar por WhatsApp',
    ctaHref: WA_SOFTWARE,
    external: true,
  },
  {
    id: 'seguidores',
    icon: <IconUsers />,
    title: 'Seguidores & Servicios Digitales',
    description:
      'Impulsa tus redes sociales con seguidores, likes y reproducciones para Instagram, TikTok, YouTube y Facebook.',
    color: '#7c3aed',
    colorBg: 'rgba(124, 58, 237, 0.08)',
    ctaText: 'Consultar por WhatsApp',
    ctaHref: WA_SEGUIDORES,
    external: true,
  },
] as const

export default function ServiceHighlights() {
  return (
    <section id="servicios" className="services" aria-label="Nuestros servicios">
      <div className="container services__inner">
        <header className="services__header">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">
            Todo lo que necesitas en el mundo digital, en un solo lugar.
          </p>
        </header>

        <div className="services__grid">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              className="service-card"
              style={
                {
                  '--card-color': s.color,
                  '--card-bg': s.colorBg,
                } as React.CSSProperties
              }
            >
              <div className="service-card__icon" aria-hidden="true">
                {s.icon}
              </div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.description}</p>
              <a
                href={s.ctaHref}
                className="service-card__link"
                {...(s.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {
                      onClick: (e: React.MouseEvent) => {
                        e.preventDefault()
                        document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
                      },
                    })}
                aria-label={`${s.ctaText} – ${s.title}`}
              >
                {s.ctaText}
                <IconArrow aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function IconPlay() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
      <polyline points="17 2 12 7 7 2" />
    </svg>
  )
}

function IconMonitor() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )
}

function IconUsers() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function IconArrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  )
}
