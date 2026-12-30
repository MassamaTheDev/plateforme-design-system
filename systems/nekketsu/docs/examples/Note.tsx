import { Note } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <Note heading="Behind the visual" preview="I start from the message" selected />
      <Note heading="What I do" preview="Brand, system, code" />
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <Note heading="Behind the visual" preview="I start from the message" selected />
      <Note heading="What I do" preview="Brand, system, code" />
    </div>
  )
}
