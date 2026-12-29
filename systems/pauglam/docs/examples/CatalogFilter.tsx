import { useState } from 'react'
import { CatalogFilterBar, CatalogFilterSheet, ChoiceGroup, Dropdown, PriceRange } from '@pauglam/ui'

/** Barre */
export function Bar() {
  const [filters, setFilters] = useState(['Douche'])
  const [sort, setSort] = useState('Nouveautés')
  return (
    <div className="min-h-72">
    <CatalogFilterBar
      filters={['Douche', 'Bain', 'Visage', 'Cadeaux']}
      selected={filters}
      onChange={setFilters}
      resultCount={filters.length === 0 ? 24 : 8 * filters.length}
      sort={<Dropdown label="Trier par" options={['Nouveautés', 'Prix croissant', 'Prix décroissant']} value={sort} onChange={setSort} />}
    />
    </div>
  )
}

/** Panneau */
export function Sheet() {
  const [tags, setTags] = useState<string[]>([])
  const [scents, setScents] = useState(['Rose'])
  const [price, setPrice] = useState<[number, number]>([0, 100])
  return (
    <CatalogFilterSheet
      filters={['Adultes', 'Enfants', 'Peaux sensibles', 'Cadeaux']}
      selected={tags}
      onChange={setTags}
      resultCount={8}
      onClose={() => {}}
      onApply={() => {}}
      onReset={() => {
        setTags([])
        setScents([])
        setPrice([0, 100])
      }}
    >
      <ChoiceGroup type="checkbox" title="Parfum" value={scents} onChange={setScents} options={['Rose', 'Lavande', 'Agrumes'].map((name) => ({ value: name, label: name }))} />
      <PriceRange value={price} onChange={setPrice} />
    </CatalogFilterSheet>
  )
}
