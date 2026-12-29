import examples from 'virtual:system'

/** Un seul exemple. wide : il occupe toute la largeur. bleed : sans marge. */
export function Stage({ name, id, wide, bleed }: { name: string; id: string; wide?: boolean; bleed?: boolean }) {
  const Example = examples[name][id]
  return (
    <div style={{ display: 'flex', flexDirection: wide ? 'column' : 'row', flexWrap: wide ? 'nowrap' : 'wrap', alignItems: wide ? 'stretch' : 'center', gap: 24, padding: bleed ? 0 : 24 }}>
      <Example />
    </div>
  )
}
