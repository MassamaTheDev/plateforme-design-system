import { useState } from 'react'
import { ProjectFolder } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  const [selected, setSelected] = useState(false)
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <ProjectFolder name="Treize XIII" selected={selected} onClick={() => setSelected(!selected)} />
    </div>
  )
}

/** Light */
export function Light() {
  const [selected, setSelected] = useState(false)
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <ProjectFolder name="Treize XIII" selected={selected} onClick={() => setSelected(!selected)} />
    </div>
  )
}
