import './TopBar.css'

const WA_URL = 'https://wa.me/51912098084?text=Hola%20quiero%20información'

const IconFacebook = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const IconInstagram = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const IconTelegram = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-16.5 6.75a2.25 2.25 0 0 0 .126 4.238l3.615 1.266 1.77 5.625a1.5 1.5 0 0 0 2.516.555l2.24-2.4 4.282 3.156a2.25 2.25 0 0 0 3.495-1.44l2.624-16.5a2.25 2.25 0 0 0-3.146-2.465zm-1.27 2.3-2.447 15.375-4.282-3.156a1.5 1.5 0 0 0-1.922.155l-1.215 1.302-.78-4.793 8.25-8.25a.375.375 0 0 0-.452-.6L7.5 12.965 4.5 11.9l14.748-6.036a.75.75 0 0 1 .68.87z" />
  </svg>
)

const IconWhatsApp = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
)

const IconHome = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

export default function TopBar() {
  const stopNav = (e: React.MouseEvent) => e.preventDefault()

  return (
    <div className="topbar" role="complementary" aria-label="Barra de navegación secundaria">
      <div className="container topbar__inner">
        <nav className="topbar__links" aria-label="Navegación secundaria">
          <a href="/" className="topbar__link" aria-label="Inicio">
            <IconHome />
            <span>Inicio</span>
          </a>

          {/* Deshabilitados – sin red social configurada */}
          <a
            href="#"
            className="topbar__link topbar__link--fb topbar__link--disabled"
            onClick={stopNav}
            aria-disabled="true"
            aria-label="Facebook no disponible"
          >
            <IconFacebook />
            <span>Facebook</span>
          </a>
          <a
            href="#"
            className="topbar__link topbar__link--ig topbar__link--disabled"
            onClick={stopNav}
            aria-disabled="true"
            aria-label="Instagram no disponible"
          >
            <IconInstagram />
            <span>Instagram</span>
          </a>
          <a
            href="#"
            className="topbar__link topbar__link--tg topbar__link--disabled"
            onClick={stopNav}
            aria-disabled="true"
            aria-label="Telegram no disponible"
          >
            <IconTelegram />
            <span>Telegram</span>
          </a>

          {/* WhatsApp – funcional */}
          <a
            href={WA_URL}
            className="topbar__link topbar__link--wa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contáctanos por WhatsApp"
          >
            <IconWhatsApp />
            <span>Whatsapp</span>
          </a>
          <a
            href={WA_URL}
            className="topbar__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Contacto</span>
          </a>
        </nav>
      </div>
    </div>
  )
}
