import { cx } from '../cx'
import { Feature, type FeatureProps } from '../blocs/Feature'

export type FeaturesProps = {
  /** Arguments à afficher (voir Feature). */
  features: Omit<FeatureProps, 'layout'>[]
  /** inline : côte à côte sur desktop. columns : empilés. */
  layout?: 'inline' | 'columns'
}

/** Groupe d'arguments de réassurance. */
export function Features({ features, layout = 'inline' }: FeaturesProps) {
  return (
    <ul className={cx('grid gap-lg desktop:gap-xl', layout === 'inline' && 'desktop:auto-cols-fr desktop:grid-flow-col')}>
      {features.map((feature) => (
        <li key={feature.title}>
          <Feature {...feature} layout={layout === 'columns' ? 'column' : 'row'} />
        </li>
      ))}
    </ul>
  )
}
