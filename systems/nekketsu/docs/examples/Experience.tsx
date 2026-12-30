import { Experience } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <Experience role="Art Director" company="IKONIQ" date="Jan 25 - Apr 26" text="Art direction for 6 clients, from brief to delivery: brand identities, the ECHONIQ media launch and websites taken from Figma to live." />
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <Experience role="Art Director" company="IKONIQ" date="Jan 25 - Apr 26" text="Art direction for 6 clients, from brief to delivery: brand identities, the ECHONIQ media launch and websites taken from Figma to live." />
    </div>
  )
}
