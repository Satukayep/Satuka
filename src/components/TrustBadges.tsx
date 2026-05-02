import './TrustBadges.css'

const BADGES = [
  {
    icon: <IconBolt />,
    title: 'Activación inmediata',
    desc: 'Recibe tus datos de acceso en minutos, directo por WhatsApp.',
  },
  {
    icon: <IconUser />,
    title: 'Atención real, sin bots',
    desc: 'Hablamos contigo de persona a persona, todos los días.',
  },
  {
    icon: <IconShield />,
    title: 'Pagos conocidos',
    desc: 'Yape, Plin, BCP y Binance. Sin links raros ni transferencias dudosas.',
  },
  {
    icon: <IconClock />,
    title: 'Todos los días',
    desc: 'Atendemos de 9:00 am a 11:00 pm. Si escribes, respondemos.',
  },
]

export default function TrustBadges() {
  return (
    <section className="trust" aria-label="Por qué confiar en Satuka">
      <div className="container trust__inner">
        <header className="trust__header">
          <h2 className="section-title">¿Por qué elegir Satuka?</h2>
          <p className="section-subtitle">
            Llevamos años atendiendo clientes en todo el Perú. Esto es lo que nos diferencia.
          </p>
        </header>

        <div className="trust__grid">
          {BADGES.map((b) => (
            <div className="trust-badge" key={b.title}>
              <div className="trust-badge__icon" aria-hidden="true">{b.icon}</div>
              <h3 className="trust-badge__title">{b.title}</h3>
              <p className="trust-badge__desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IconBolt() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}

function IconUser() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
