import { useState } from 'react'
import { PriceRange } from '@pauglam/ui'

/** De 0 à 100 € */
export function Default() {
  const [range, setRange] = useState<[number, number]>([25, 75])
  return <PriceRange value={range} onChange={setRange} className="max-w-[425px]" />
}
