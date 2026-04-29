import './Hero.css'

const WHATSAPP_URL = 'https://wa.me/51912098084?text=Hola%20quiero%20información'

export default function Hero() {
  return (
    <section className="hero" aria-label="Sección principal">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">Mundo Digital a tu Alcance</span>

          <h1 className="hero__title">¡Satuka!</h1>

          <p className="hero__desc">
            Cada día intentamos con esfuerzo, dedicación, compromiso, lealtad y responsabilidad
            convertirnos en el principal proveedor de tarjetas de recargas móviles y proveedores
            de cuentas multimedia en Latino América.
          </p>

          <div className="hero__actions">
            <a
              href={WHATSAPP_URL}
              className="btn btn-primary hero__btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Realizar compra por WhatsApp"
            >
              <IconCart aria-hidden="true" />
              Realizar Compra
            </a>
            <a
              href="#servicios"
              className="btn hero__btn-outline"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Ver Servicios
            </a>
          </div>

          <div className="hero__trust">
            <span className="hero__trust-item">
              <IconCheck aria-hidden="true" /> Entrega inmediata
            </span>
            <span className="hero__trust-item">
              <IconCheck aria-hidden="true" /> Atención 24/7
            </span>
            <span className="hero__trust-item">
              <IconCheck aria-hidden="true" /> 100% digital
            </span>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__img-wrapper">
            <img
              src="/logo.png"
              alt="Satuka"
              className="hero__logo-img"
              width="340"
              height="340"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>

      <div className="hero__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  )
}

function IconCart() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
