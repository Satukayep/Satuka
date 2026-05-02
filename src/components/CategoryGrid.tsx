import { useState } from 'react'
import './CategoryGrid.css'

const WA_BASE = 'https://wa.me/51912098084'
const WA_GENERAL = `${WA_BASE}?text=${encodeURIComponent('Hola quiero información')}`
const IMG_BASE = 'https://pyendigital.com/wp-content/uploads/2023/12/'

const waProduct = (name: string) =>
  `${WA_BASE}?text=${encodeURIComponent(`Hola, quiero comprar ${name}. ¿Me das información?`)}`

/* NOTA: Las imágenes de productos se cargan desde el sitio original.
   Para producción, descarga y auto-hospeda en /public/assets/productos/
   y actualiza las rutas correspondientes. */

const CATEGORIES = [
  {
    id: 'multimedia',
    label: 'Servicios Multimedia',
    color: '#e50914',
    products: [
      { name: 'Netflix', img: `${IMG_BASE}tarjeta_netflix-1.png` },
      { name: 'Disney+', img: `${IMG_BASE}tarjeta_disney-1.png` },
      { name: 'HBO Max', img: `${IMG_BASE}tarjeta_hbo_max-1.png` },
      { name: 'Amazon Prime', img: `${IMG_BASE}tarjeta_amazon-1.png` },
      { name: 'Paramount+', img: `${IMG_BASE}tarjeta_paramount-1.png` },
      { name: 'IPTV', img: `${IMG_BASE}tarjeta_iptv-1.png` },
      { name: 'Crunchyroll', img: `${IMG_BASE}tarjeta_crunchyroll-1.png` },
      { name: 'YouTube Premium', img: `${IMG_BASE}tarjeta_youtube_premium-1.png` },
      { name: 'Spotify', img: `${IMG_BASE}tarjeta_spotify-1.png` },
      { name: 'Apple TV', img: `${IMG_BASE}tarjeta_apple_tv-1.png` },
      { name: 'Apple Music', img: `${IMG_BASE}tarjeta_apple_music-2.png` },
      { name: 'Apple One', img: `${IMG_BASE}tarjeta_apple_one-2.png` },
      { name: 'Magis TV', img: `${IMG_BASE}tarjeta_magis_tv-1.png` },
      { name: 'Vix', img: `${IMG_BASE}tarjeta_vix-2.png` },
      { name: 'DirectTV', img: `${IMG_BASE}tarjeta_directv-2.png` },
    ],
  },
  {
    id: 'software',
    label: 'Software y Licencias',
    color: '#0078d4',
    products: [
      { name: 'Canva', img: `${IMG_BASE}tarjeta_canva-1.png` },
      { name: 'Office 365', img: `${IMG_BASE}tarjeta_office_365-2.png` },
      { name: 'Office 2019', img: `${IMG_BASE}tarjeta_office_2019-2.png` },
      { name: 'PicsArt', img: `${IMG_BASE}tarjeta_picsart-2.png` },
      { name: 'Windows 10', img: `${IMG_BASE}tarjeta_windows10-2.png` },
      { name: 'Windows 11', img: `${IMG_BASE}tarjeta_windows11-2.png` },
      { name: 'Páginas Web', img: `${IMG_BASE}tarjeta_paginas_web-2.png` },
      { name: 'Hosting', img: `${IMG_BASE}tarjeta_hosting-1.png` },
      { name: 'Diseño Gráfico', img: `${IMG_BASE}tarjeta_diseno_grafico-2.png` },
      { name: 'Kaspersky', img: `${IMG_BASE}tarjeta_kaspersky-2.png` },
      { name: 'Norton', img: `${IMG_BASE}tarjeta_norton-2.png` },
      { name: 'McAfee', img: `${IMG_BASE}tarjeta_mcafee-2.png` },
    ],
  },
  {
    id: 'seguidores',
    label: 'Seguidores & Más',
    color: '#e91e8c',
    products: [
      { name: 'Instagram Likes', img: `${IMG_BASE}tarjeta_instagram_likes-1.png` },
      { name: 'Instagram Follows', img: `${IMG_BASE}tarjeta_instagram_follows-1.png` },
      { name: 'TikTok Likes', img: `${IMG_BASE}tarjeta_tiktok_likes-1.png` },
      { name: 'TikTok Follow', img: `${IMG_BASE}tarjeta_tiktok_follow-1.png` },
      { name: 'YouTube Likes', img: `${IMG_BASE}tarjeta_youtube_likes-1.png` },
      { name: 'YouTube Subs', img: `${IMG_BASE}tarjeta_youtube_subs-1.png` },
      { name: 'Facebook Likes', img: `${IMG_BASE}tarjeta_facebook_likes-1.png` },
      { name: 'Facebook Follow', img: `${IMG_BASE}tarjeta_facebook_follow-1.png` },
    ],
  },
] as const

export default function CategoryGrid() {
  const [activeTab, setActiveTab] = useState<string>(CATEGORIES[0].id)

  const active = CATEGORIES.find((c) => c.id === activeTab) ?? CATEGORIES[0]

  return (
    <section id="catalogo" className="catgrid" aria-label="Catálogo de productos por categoría">
      <div className="container">
        <header className="catgrid__header">
          <h2 className="section-title">Nuestro Catálogo</h2>
          <p className="section-subtitle">
            Elige tu plataforma o servicio y escríbenos por WhatsApp para activarlo hoy.
            Revisa las categorías, selecciona lo que necesitas y te damos el precio en segundos.
          </p>
        </header>

        {/* Tabs */}
        <div className="catgrid__tabs" role="tablist" aria-label="Categorías de productos">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeTab === cat.id}
              aria-controls={`panel-${cat.id}`}
              id={`tab-${cat.id}`}
              className={`catgrid__tab${activeTab === cat.id ? ' catgrid__tab--active' : ''}`}
              style={{ '--tab-color': cat.color } as React.CSSProperties}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
              <span className="catgrid__tab-count">{cat.products.length}</span>
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        <div
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="catgrid__panel"
        >
          <div className="catgrid__grid">
            {active.products.map((product) => (
              <a
                key={product.name}
                href={waProduct(product.name)}
                className="product-card"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar precio de ${product.name} por WhatsApp`}
              >
                <div className="product-card__img-wrapper">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="product-card__img"
                    width="200"
                    height="250"
                    loading="lazy"
                  />
                  <div className="product-card__brand-cover" aria-hidden="true">
                    <img src="/logo.png" alt="" className="product-card__brand-logo" width="80" height="80" />
                  </div>
                </div>
                <span className="product-card__name">{product.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* CTA general */}
        <div className="catgrid__footer">
          <p className="catgrid__footer-text">
            ¿No encuentras lo que buscas? Escríbenos — tenemos más opciones disponibles.
          </p>
          <a
            href={WA_GENERAL}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp aria-hidden="true" />
            Consultar por WhatsApp
          </a>
          <p className="catgrid__footer-micro">
            Atención 9:00 am – 11:00 pm | Pagos: Yape, Plin, BCP, Binance
          </p>
        </div>
      </div>
    </section>
  )
}

function IconWhatsApp() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}
