import { cx } from '../cx'
import { Icon } from '../atoms/Icon'

const trends = {
  up: { icon: 'arrow-up', iconColor: 'text-teal-mint', text: '' },
  down: { icon: 'arrow-down', iconColor: 'text-error', text: 'text-error' },
  neutral: { icon: 'minus', iconColor: '', text: '' },
} as const

export type KpiCardProps = {
  /** Nom de l'indicateur. */
  label: string
  /** Valeur déjà mise en forme, par exemple « 12 480 € ». */
  value: string
  /** Évolution, avec sa période de comparaison. */
  variation: string
  /** Sens de l'évolution : il choisit la flèche et la couleur. */
  trend?: keyof typeof trends
}

/** Chiffre clé du tableau de bord (back-office). */
export function KpiCard({ label, value, variation, trend = 'neutral' }: KpiCardProps) {
  const { icon, iconColor, text } = trends[trend]
  return (
    <article className="flex w-full max-w-[358px] flex-col gap-sm rounded-xl border border-neutral-200 bg-surface p-lg">
      <h3 className="type-small">{label}</h3>
      <p className="type-h2">{value}</p>
      <p className={cx('type-small flex items-center gap-xs', text)}>
        <Icon name={icon} size={20} className={iconColor} />
        {variation}
      </p>
    </article>
  )
}
