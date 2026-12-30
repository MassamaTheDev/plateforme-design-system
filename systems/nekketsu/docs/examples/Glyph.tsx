import { Glyph } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <div className="flex gap-4 text-(--color-fg)">
        {(['clock', 'expand', 'location', 'mail', 'spark', 'work'] as const).map((n) => (
          <Glyph key={n} name={n} className="size-6" />
        ))}
      </div>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <div className="flex gap-4 text-(--color-fg)">
        {(['clock', 'expand', 'location', 'mail', 'spark', 'work'] as const).map((n) => (
          <Glyph key={n} name={n} className="size-6" />
        ))}
      </div>
    </div>
  )
}
