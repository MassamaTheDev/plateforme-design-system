import { useState } from 'react'
import { ProjectItem } from '@nekketsu/ui'
import image from '../../src/assets/cards/project.png'

/** Dark */
export function Dark() {
  const [selected, setSelected] = useState(false)
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <ProjectItem name="Project name" image={image} selected={selected} onClick={() => setSelected(!selected)} />
    </div>
  )
}

/** Light */
export function Light() {
  const [selected, setSelected] = useState(false)
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <ProjectItem name="Project name" image={image} selected={selected} onClick={() => setSelected(!selected)} />
    </div>
  )
}
