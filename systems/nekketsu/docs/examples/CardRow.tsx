import { CardRow } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <CardRow className="max-w-[350px]" heading="Art Director, IKONIQ" text="January 2025 to April 2026" />
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <CardRow className="max-w-[350px]" heading="Art Director, IKONIQ" text="January 2025 to April 2026" />
    </div>
  )
}
