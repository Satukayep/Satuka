import { useState } from 'react'
import './FAQ.css'

const WA_URL =
  'https://wa.me/51912098084?text=Hola%2C+tengo+una+consulta+sobre+sus+servicios.'

const FAQS = [
  {
    q: '¿Cómo hago mi pedido?',
    a: 'Es muy simple: escríbenos por WhatsApp, dinos qué plataforma o servicio quieres, realizas el pago por el método que prefieras (Yape, Plin, BCP o Binance) y nosotros te enviamos los datos de acceso o activación directamente al chat.',
  },
  {
    q: '¿Cuánto demora la activación o entrega?',
    a: 'La mayoría de activaciones se completan en pocos minutos tras confirmar el pago. En casos puntuales puede demorar un poco más, pero siempre te avisamos por WhatsApp.',
  },
  {
    q: '¿Cuánto dura el servicio? ¿Es mensual?',
    a: 'Depende del producto. La mayoría de plataformas de streaming se ofrecen en plan mensual, aunque algunos servicios tienen opciones distintas. Te informamos la duración exacta antes de que pagues.',
  },
  {
    q: '¿En qué dispositivos puedo usarlo?',
    a: 'Depende de la plataforma. En general, Netflix, Disney+, Spotify y similares funcionan en celular, tablet, PC y Smart TV. Si tienes dudas sobre un dispositivo específico, consúltanos y te confirmamos.',
  },
  {
    q: '¿Qué pasa si tengo algún problema con el servicio?',
    a: 'Escríbenos por WhatsApp dentro de nuestro horario de atención (9:00 am – 11:00 pm) y revisamos tu caso. Hacemos seguimiento hasta resolverlo. No te dejamos solo.',
  },
  {
    q: '¿Qué métodos de pago aceptan?',
    a: 'Aceptamos Yape, Plin, BCP (transferencia o depósito) y Binance (USDT u opción equivalente). Antes de pagar, te confirmamos el monto exacto por WhatsApp.',
  },
  {
    q: '¿Cuál es el horario de atención?',
    a: 'Atendemos todos los días de 9:00 am a 11:00 pm (hora Perú). Fuera de ese horario puedes dejarnos tu mensaje y te respondemos en cuanto abramos.',
  },
  {
    q: '¿Puedo renovar mi servicio cuando vence?',
    a: 'Sí. Escríbenos antes de que venza o el mismo día y te ayudamos con la renovación. Muchos clientes renuevan mensualmente de forma recurrente.',
  },
  {
    q: '¿Es seguro comprar aquí?',
    a: 'Llevamos años atendiendo clientes en todo el Perú. No pedimos datos personales sensibles, solo los necesarios para la activación. Atendemos vía WhatsApp de forma directa y personalizada, sin bots.',
  },
  {
    q: '¿Venden para cualquier parte del Perú?',
    a: 'Sí, atendemos a todo el Perú. Como el servicio es 100% digital, solo necesitas conexión a internet para recibir tu activación.',
  },
  {
    q: '¿Puedo pedir varios servicios a la vez?',
    a: 'Claro. Puedes combinar, por ejemplo, una plataforma de streaming y un antivirus en el mismo pedido. Consúltanos y te cotizamos todo junto.',
  },
  {
    q: '¿Qué necesito para usar el servicio?',
    a: 'Solo necesitas el dispositivo compatible (celular, PC o Smart TV según el caso) y conexión a internet. Nosotros te guiamos en la activación paso a paso si lo necesitas.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  const toggle = (i: number) => setOpen(open === i ? null : i)

  return (
    <section className="faq" id="faq" aria-label="Preguntas frecuentes">
      <div className="container faq__inner">
        <header className="faq__header">
          <h2 className="section-title">Preguntas Frecuentes</h2>
          <p className="section-subtitle">
            Resolvemos tus dudas antes de que las tengas.
          </p>
        </header>

        <div className="faq__list" role="list">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className={`faq__item${isOpen ? ' faq__item--open' : ''}`}
                role="listitem"
              >
                <button
                  className="faq__question"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-btn-${i}`}
                >
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden="true">
                    <IconChevron />
                  </span>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="faq__answer"
                  hidden={!isOpen}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="faq__cta">
          <p className="faq__cta-text">¿Tienes otra duda?</p>
          <a
            href={WA_URL}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
          >
            <IconWhatsApp aria-hidden="true" />
            Escríbenos por WhatsApp
          </a>
          <p className="faq__cta-micro">
            Atención 9:00 am – 11:00 pm | Pagos: Yape, Plin, BCP, Binance
          </p>
        </div>
      </div>
    </section>
  )
}

function IconChevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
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
