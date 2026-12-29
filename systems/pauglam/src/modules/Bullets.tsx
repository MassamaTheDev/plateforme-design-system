import { cx } from '../cx'
import { Bullet, type BulletProps } from '../blocs/Bullet'

export type BulletsProps = {
  /** Une ligne par puce. */
  items: string[]
  /** Forme de la puce. */
  marker?: BulletProps['marker']
  /** Pictogramme pour marker="icon". */
  icon?: BulletProps['icon']
  /** Deux colonnes sur desktop seulement. */
  columns?: 1 | 2
}

/** Liste à puces. */
export function Bullets({ items, marker, icon, columns = 1 }: BulletsProps) {
  return (
    <ul className={cx('grid gap-x-xl gap-y-sm', columns === 2 && 'desktop:grid-cols-2')}>
      {items.map((item) => (
        <Bullet key={item} marker={marker} icon={icon}>
          {item}
        </Bullet>
      ))}
    </ul>
  )
}
