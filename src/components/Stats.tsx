import { useEffect } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import { useIntersection } from '../hooks/useIntersection'
import './Stats.css'

/* REEMPLAZAR: Actualiza estos valores con los reales del negocio.
   El sitio original mostraba "+0" (plugin sin configurar).
   Los valores actuales son estimaciones basadas en el año de fundación (2017). */
const STATS = [
  { label: 'Años de Experiencia', value: 7, prefix: '+', suffix: '' },
  { label: 'Productos', value: 50, prefix: '+', suffix: '' },
  { label: 'Clientes', value: 1000, prefix: '+', suffix: '' },
  { label: 'Activaciones', value: 10000, prefix: '+', suffix: '' },
] as const

export default function Stats() {
  const { ref, isVisible } = useIntersection(0.3)

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="stats"
      aria-label="Nuestros números"
    >
      <div className="stats__bg" aria-hidden="true" />
      <div className="container stats__inner">
        {STATS.map((stat, i) => (
          <StatItem
            key={stat.label}
            {...stat}
            active={isVisible}
            delay={i * 150}
          />
        ))}
      </div>
    </section>
  )
}

type StatItemProps = {
  label: string
  value: number
  prefix: string
  suffix: string
  active: boolean
  delay: number
}

function StatItem({ label, value, prefix, suffix, active, delay }: StatItemProps) {
  const { count, start } = useCountUp(value, 2200)

  useEffect(() => {
    if (active) {
      const t = setTimeout(start, delay)
      return () => clearTimeout(t)
    }
  }, [active, delay, start])

  return (
    <div className="stat-item" aria-label={`${label}: ${prefix}${value}${suffix}`}>
      <span className="stat-item__number" aria-hidden="true">
        {prefix}
        {count.toLocaleString('es-PY')}
        {suffix}
      </span>
      <span className="stat-item__label">{label}</span>
    </div>
  )
}
