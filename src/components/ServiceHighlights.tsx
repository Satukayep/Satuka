import './ServiceHighlights.css'

const WHATSAPP_URL = 'https://wa.me/51912098084?text=Hola%20quiero%20información'

const SERVICES = [
  {
    id: 'juegos',
    icon: <IconGamepad />,
    title: 'Juegos en Línea',
    description:
      'Las recargas más solicitadas a nivel mundial en 1 sólo lugar. Disponibles desde la comodidad de tu hogar.',
    color: 'var(--color-primary)',
    colorBg: 'rgba(233, 30, 140, 0.08)',
  },
  {
    id: 'multimedia',
    icon: <IconPlay />,
    title: 'Servicios Multimedia',
    description:
      'No te pierdas de tus series y películas favoritas, disponemos de membresías por pantallas o cuentas completas en servicios multimedia.',
    color: 'var(--color-secondary)',
    colorBg: 'rgba(0, 188, 212, 0.08)',
  },
  {
    id: 'recargas',
    icon: <IconPhone />,
    title: 'Recargas Celulares',
    description:
      'Mantén a los tuyos conectados con recargas celulares en Paraguay desde la comodidad de tu hogar.',
    color: '#7c3aed',
    colorBg: 'rgba(124, 58, 237, 0.08)',
  },
] as const

export default function ServiceHighlights() {
  return (
    <section id="servicios" className="services" aria-label="Nuestros servicios">
      <div className="container services__inner">
        <header className="services__header">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">
            Todo el mundo digital que necesitás, en un solo lugar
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
                href={WHATSAPP_URL}
                className="service-card__link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contactar para ${s.title}`}
              >
                Saber más
                <IconArrow aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function IconGamepad() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="12" x2="10" y2="12" />
      <line x1="8" y1="10" x2="8" y2="14" />
      <line x1="15" y1="13" x2="15.01" y2="13" />
      <line x1="18" y1="11" x2="18.01" y2="11" />
      <rect x="2" y="6" width="20" height="12" rx="2" />
    </svg>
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

function IconPhone() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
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
