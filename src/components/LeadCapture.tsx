import { useState, useRef } from 'react'
import './LeadCapture.css'

/* Configuración por variables de entorno:
   VITE_ENABLE_LEAD_FORM=true   → muestra el formulario (default: true)
   VITE_FORM_ENDPOINT=https://... → endpoint POST (si no se define, modo demo)
*/
const ENABLED = import.meta.env.VITE_ENABLE_LEAD_FORM !== 'false'
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT ?? ''

type FormState = 'idle' | 'submitting' | 'success' | 'error'

type FormData = {
  name: string
  email: string
  message: string
}

const EMPTY: FormData = { name: '', email: '', message: '' }

export default function LeadCapture() {
  if (!ENABLED) return null

  return (
    <section id="contacto-form" className="lead" aria-label="Formulario de contacto">
      <div className="lead__bg" aria-hidden="true" />
      <div className="container lead__inner">
        <div className="lead__content">
          <span className="lead__eyebrow">¿Tenés alguna consulta?</span>
          <h2 className="lead__title">Escribinos</h2>
          <p className="lead__desc">
            Completá el formulario y nuestro equipo te responderá a la brevedad.
            También podés contactarnos directamente por WhatsApp.
          </p>
          <a
            href="https://wa.me/51912098084"
            className="btn btn-whatsapp lead__wa-btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
          >
            <IconWhatsApp aria-hidden="true" />
            Ir a WhatsApp
          </a>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}

function ContactForm() {
  const [form, setForm] = useState<FormData>(EMPTY)
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const validate = (): boolean => {
    const errs: Partial<FormData> = {}
    if (!form.name.trim()) errs.name = 'El nombre es requerido'
    if (!form.email.trim()) {
      errs.email = 'El email es requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Email inválido'
    }
    if (!form.message.trim()) errs.message = 'El mensaje es requerido'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((e) => ({ ...e, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setState('submitting')

    if (!ENDPOINT) {
      /* Modo demo: sin endpoint configurado */
      await new Promise((r) => setTimeout(r, 1200))
      setState('success')
      setForm(EMPTY)
      return
    }

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setState('success')
        setForm(EMPTY)
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="lead-form lead-form--success" role="alert">
        <div className="lead-form__success-icon" aria-hidden="true">
          <IconCheck />
        </div>
        <h3>¡Mensaje enviado!</h3>
        <p>Gracias por contactarnos. Te responderemos a la brevedad.</p>
        <button
          className="btn btn-outline"
          onClick={() => setState('idle')}
          type="button"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      className="lead-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de contacto"
    >
      {!ENDPOINT && (
        <div className="lead-form__demo-banner" role="note">
          <IconInfo aria-hidden="true" />
          <span>
            <strong>Modo demo:</strong> Configura{' '}
            <code>VITE_FORM_ENDPOINT</code> en tu <code>.env</code> para activar
            el envío real.
          </span>
        </div>
      )}

      <div className="lead-form__field">
        <label htmlFor="lead-name" className="lead-form__label">
          Nombre completo <span aria-hidden="true">*</span>
        </label>
        <input
          id="lead-name"
          name="name"
          type="text"
          className={`lead-form__input${errors.name ? ' lead-form__input--error' : ''}`}
          value={form.name}
          onChange={handleChange}
          placeholder="Tu nombre"
          autoComplete="name"
          required
          aria-required="true"
          aria-describedby={errors.name ? 'error-name' : undefined}
        />
        {errors.name && (
          <span id="error-name" className="lead-form__error" role="alert">
            {errors.name}
          </span>
        )}
      </div>

      <div className="lead-form__field">
        <label htmlFor="lead-email" className="lead-form__label">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="lead-email"
          name="email"
          type="email"
          className={`lead-form__input${errors.email ? ' lead-form__input--error' : ''}`}
          value={form.email}
          onChange={handleChange}
          placeholder="tu@email.com"
          autoComplete="email"
          required
          aria-required="true"
          aria-describedby={errors.email ? 'error-email' : undefined}
        />
        {errors.email && (
          <span id="error-email" className="lead-form__error" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className="lead-form__field">
        <label htmlFor="lead-message" className="lead-form__label">
          Mensaje <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="lead-message"
          name="message"
          className={`lead-form__textarea${errors.message ? ' lead-form__input--error' : ''}`}
          value={form.message}
          onChange={handleChange}
          placeholder="¿En qué podemos ayudarte?"
          rows={4}
          required
          aria-required="true"
          aria-describedby={errors.message ? 'error-message' : undefined}
        />
        {errors.message && (
          <span id="error-message" className="lead-form__error" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      {state === 'error' && (
        <p className="lead-form__submit-error" role="alert">
          Ocurrió un error al enviar. Intentá de nuevo o contáctanos por WhatsApp.
        </p>
      )}

      <button
        type="submit"
        className="btn btn-primary lead-form__submit"
        disabled={state === 'submitting'}
        aria-busy={state === 'submitting'}
      >
        {state === 'submitting' ? (
          <>
            <IconSpinner aria-hidden="true" />
            Enviando...
          </>
        ) : (
          'Enviar mensaje'
        )}
      </button>
    </form>
  )
}

function IconWhatsApp() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function IconInfo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

function IconSpinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      style={{ animation: 'spin 0.8s linear infinite' }}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}
