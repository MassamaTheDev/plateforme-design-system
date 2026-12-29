import { useState } from 'react'
import { SearchField } from '@pauglam/ui'

const products = ['savon à la rose', 'savon exfoliant', "savon d'Alep", 'savon surgras', 'bombe de bain', 'brume mûre']

/** Avec suggestions (tapez « savon ») */
export function Suggestions() {
  const [query, setQuery] = useState('')
  const [searched, setSearched] = useState('')
  return (
    <div className="flex min-h-80 w-full max-w-[320px] flex-col gap-sm">
      <SearchField
        value={query}
        onChange={setQuery}
        onSearch={setSearched}
        onSeeAll={() => setSearched(query)}
        suggestions={products.filter((p) => p.includes(query.toLowerCase()))}
      />
      {searched && <p className="type-small">Recherche lancée : {searched}</p>}
    </div>
  )
}
