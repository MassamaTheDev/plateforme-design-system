import { Button, CardRow, Glyph, SimpleCard } from '@nekketsu/ui'
import avatar from '../../src/assets/cards/avatar.png'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <SimpleCard>
        <div className="flex items-center gap-[18px]">
          <img src={avatar} alt="" className="h-[86px] w-[72px] rounded-[12px] object-cover" />
          <div>
            <p className="text-[24px] leading-[1.2]">Lionel Zohoun</p>
            <p className="text-[16px]">UI/Product Designer</p>
          </div>
        </div>
        <p className="text-[14px] leading-[1.4] text-(--color-fg-soft)">I design the brand, build the system and prep it for code.</p>
        <Button kind="soft" className="w-full">
          <Glyph name="mail" /> Email me
        </Button>
      </SimpleCard>
      <SimpleCard chip="Experience" glyph="clock" heading="Where I have worked" onExpand={() => {}}>
        <CardRow heading="Art Director, IKONIQ" text="January 2025 to April 2026" />
        <CardRow heading="Lead Designer, Alkebulan Studios 55" text="June to November 2023" />
      </SimpleCard>
      <SimpleCard className="w-[147px] justify-between">
        <p className="text-[14px] leading-[1.4] text-(--color-fg-soft)">years of experience</p>
        <p className="text-[62px] leading-none tracking-[-0.025em]">4+</p>
      </SimpleCard>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <SimpleCard>
        <div className="flex items-center gap-[18px]">
          <img src={avatar} alt="" className="h-[86px] w-[72px] rounded-[12px] object-cover" />
          <div>
            <p className="text-[24px] leading-[1.2]">Lionel Zohoun</p>
            <p className="text-[16px]">UI/Product Designer</p>
          </div>
        </div>
        <p className="text-[14px] leading-[1.4] text-(--color-fg-soft)">I design the brand, build the system and prep it for code.</p>
        <Button kind="soft" className="w-full">
          <Glyph name="mail" /> Email me
        </Button>
      </SimpleCard>
      <SimpleCard chip="Experience" glyph="clock" heading="Where I have worked" onExpand={() => {}}>
        <CardRow heading="Art Director, IKONIQ" text="January 2025 to April 2026" />
        <CardRow heading="Lead Designer, Alkebulan Studios 55" text="June to November 2023" />
      </SimpleCard>
      <SimpleCard className="w-[147px] justify-between">
        <p className="text-[14px] leading-[1.4] text-(--color-fg-soft)">years of experience</p>
        <p className="text-[62px] leading-none tracking-[-0.025em]">4+</p>
      </SimpleCard>
    </div>
  )
}
