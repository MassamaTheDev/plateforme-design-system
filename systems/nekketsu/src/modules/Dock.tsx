import { Fragment } from 'react'
import { DockItem, type DockItemProps } from '../blocs/DockItem'
import { dockApps } from './dockApps'

export type DockProps = {
  apps?: DockItemProps[]
  /** Nom de l'application avant laquelle tracer le séparateur. */
  dividerBefore?: string
  className?: string
}

export function Dock({ apps = dockApps, dividerBefore = 'Contacts', className = '' }: DockProps) {
  return (
    <nav aria-label="Dock" className={`inline-flex items-center justify-center gap-[5px] rounded-[20px] border border-white/20 bg-white/20 px-[15px] py-[10px] backdrop-blur-[25px] max-sm:[zoom:0.5] ${className}`}>
      {apps.map((app) => (
        <Fragment key={app.label}>
          {app.label === dividerBefore && <span aria-hidden className="mx-3 h-11 w-[0.5px] self-center bg-black" />}
          <DockItem {...app} />
        </Fragment>
      ))}
    </nav>
  )
}
