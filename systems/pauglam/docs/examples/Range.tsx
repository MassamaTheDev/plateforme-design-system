import { useState } from 'react'
import { Range } from '@pauglam/ui'

/** Avec repères */
export function Marks() {
  const [value, setValue] = useState(50)
  return (
    <Range
      label="Prix maximum"
      value={value}
      onChange={setValue}
      step={5}
      format={(n) => `${n} €`}
      marks={['0 €', '25 €', '50 €', '75 €', '100 €']}
      className="max-w-[360px] pt-9"
    />
  )
}
