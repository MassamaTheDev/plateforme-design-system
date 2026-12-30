import { OpenToWork } from '@nekketsu/ui'
import avatar from '../../src/assets/cards/avatar.png'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <div className="min-h-[190px]">
        <OpenToWork avatar={avatar} role="UI/Product Designer" text="I design the brand, build the system and prep it for code." cta="Bring me a project" />
      </div>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <div className="min-h-[190px]">
        <OpenToWork avatar={avatar} role="UI/Product Designer" text="I design the brand, build the system and prep it for code." cta="Bring me a project" />
      </div>
    </div>
  )
}
