import './FeaturedServices.css'

const WHATSAPP_URL = 'https://wa.me/51912098084?text=Hola%20quiero%20información'

export default function FeaturedServices() {
  return (
    <section id="productos" className="featured" aria-label="Productos y servicios destacados">
      <div className="container featured__inner">
        {/* Imagen izquierda */}
        <div className="featured__media">
          <div className="featured__img-wrapper">
            <img
              src="/assets/hero-featured.jpg"
              alt="Servicios multimedia digitales – pantalla mostrando Netflix"
              className="featured__img"
              width="600"
              height="400"
              loading="lazy"
            />
            <div className="featured__img-badge" aria-hidden="true">
              <IconStar />
              <span>+50 Productos</span>
            </div>
          </div>
        </div>

        {/* Contenido derecho */}
        <div className="featured__content">
          <span className="featured__eyebrow">Lo que ofrecemos</span>
          <h2 className="featured__title">Productos y Servicios Digitales</h2>
          <p className="featured__desc">
            Somos tu tienda digital de confianza en Perú. Ofrecemos plataformas de
            streaming, licencias de software y servicios para redes sociales — todo
            activado de forma rápida y con soporte real de persona a persona.
          </p>

          <ul className="featured__list">
            <li className="featured__list-item">
              <IconCheck />
              Plataformas de streaming (mensual o anual según disponibilidad)
            </li>
            <li className="featured__list-item">
              <IconCheck />
              Licencias de software y antivirus
            </li>
            <li className="featured__list-item">
              <IconCheck />
              Servicios para redes sociales (seguidores, likes y más)
            </li>
            <li className="featured__list-item">
              <IconCheck />
              Atención personalizada vía WhatsApp, sin bots
            </li>
          </ul>

          <a
            href={WHATSAPP_URL}
            className="btn btn-primary featured__cta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
          >
            <IconWhatsApp aria-hidden="true" />
            Escríbenos por WhatsApp
          </a>
          <p className="featured__cta-micro">
            Cuéntanos qué buscas y te asesoramos al instante.
          </p>
        </div>
      </div>
    </section>
  )
}

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function IconStar() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function IconWhatsApp() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}
