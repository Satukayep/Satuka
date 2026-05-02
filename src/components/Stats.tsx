import { useEffect } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import { useIntersection } from '../hooks/useIntersection'
import './Stats.css'

type NumericStat = {
  kind: 'number'
  label: string
  value: number
  prefix: string
  suffix: string
}

type IconStat = {
  kind: 'icon'
  label: string
  sublabel: string
  icon: React.ReactNode
}

type StatConfig = NumericStat | IconStat

const STATS: StatConfig[] = [
  { kind: 'number', label: 'Años activos', value: 5,  prefix: '+', suffix: '' },
  { kind: 'number', label: 'Productos disponibles', value: 50, prefix: '+', suffix: '' },
  {
    kind: 'icon',
    label: 'Atención diaria',
    sublabel: '9:00 am – 11:00 pm',
    icon: <IconClock />,
  },
  {
    kind: 'icon',
    label: 'Soporte por WhatsApp',
    sublabel: 'Yape · Plin · BCP · Binance',
    icon: <IconWhatsApp />,
  },
]

export default function Stats() {
  const { ref, isVisible } = useIntersection(0.3)

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="stats"
      aria-label="Por qué elegirnos"
    >
      <div className="stats__bg" aria-hidden="true" />
      <div className="container stats__inner">
        {STATS.map((stat, i) =>
          stat.kind === 'number' ? (
            <NumericStatItem key={stat.label} stat={stat} active={isVisible} delay={i * 150} />
          ) : (
            <IconStatItem key={stat.label} stat={stat} />
          )
        )}
      </div>
    </section>
  )
}

function NumericStatItem({
  stat,
  active,
  delay,
}: {
  stat: NumericStat
  active: boolean
  delay: number
}) {
  const { count, start } = useCountUp(stat.value, 2200)

  useEffect(() => {
    if (active) {
      const t = setTimeout(start, delay)
      return () => clearTimeout(t)
    }
  }, [active, delay, start])

  return (
    <div
      className="stat-item"
      aria-label={`${stat.label}: ${stat.prefix}${stat.value}${stat.suffix}`}
    >
      <span className="stat-item__number" aria-hidden="true">
        {stat.prefix}
        {count.toLocaleString('es-PE')}
        {stat.suffix}
      </span>
      <span className="stat-item__label">{stat.label}</span>
    </div>
  )
}

function IconStatItem({ stat }: { stat: IconStat }) {
  return (
    <div className="stat-item stat-item--icon" aria-label={`${stat.label}: ${stat.sublabel}`}>
      <span className="stat-item__icon" aria-hidden="true">
        {stat.icon}
      </span>
      <span className="stat-item__label">{stat.label}</span>
      <span className="stat-item__sublabel">{stat.sublabel}</span>
    </div>
  )
}

function IconClock() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function IconWhatsApp() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}
