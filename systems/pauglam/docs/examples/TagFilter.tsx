import { useState } from 'react'
import { TagFilter } from '@pauglam/ui'

/** Filtres au choix */
export function Toggle() {
  const [active, setActive] = useState('Douche')
  return ['Douche', 'Bain', 'Visage'].map((name) => (
    <TagFilter key={name} active={name === active} onClick={() => setActive(name)}>
      {name}
    </TagFilter>
  ))
}
