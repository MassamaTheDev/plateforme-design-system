import { Button, Window } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <Window heading="Contact" actions={<><Button kind="soft">Cancel</Button><Button>Send</Button></>}>
        <div className="flex flex-col gap-4 text-[14px] font-semibold">
          <label className="flex flex-col gap-1.5">Your name<input className="rounded-[12px] border border-(--color-card-edge) bg-(--color-tint-1) px-3 py-[10px] font-normal" /></label>
          <label className="flex flex-col gap-1.5">Your email<input type="email" className="rounded-[12px] border border-(--color-card-edge) bg-(--color-tint-1) px-3 py-[10px] font-normal" /></label>
          <label className="flex flex-col gap-1.5">Your message<textarea rows={5} placeholder="A brief, an idea, a role to fill?" className="rounded-[12px] border border-(--color-card-edge) bg-(--color-tint-1) px-3 py-[10px] font-normal" /></label>
        </div>
      </Window>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <Window heading="Contact" actions={<><Button kind="soft">Cancel</Button><Button>Send</Button></>}>
        <div className="flex flex-col gap-4 text-[14px] font-semibold">
          <label className="flex flex-col gap-1.5">Your name<input className="rounded-[12px] border border-(--color-card-edge) bg-(--color-tint-1) px-3 py-[10px] font-normal" /></label>
          <label className="flex flex-col gap-1.5">Your email<input type="email" className="rounded-[12px] border border-(--color-card-edge) bg-(--color-tint-1) px-3 py-[10px] font-normal" /></label>
          <label className="flex flex-col gap-1.5">Your message<textarea rows={5} placeholder="A brief, an idea, a role to fill?" className="rounded-[12px] border border-(--color-card-edge) bg-(--color-tint-1) px-3 py-[10px] font-normal" /></label>
        </div>
      </Window>
    </div>
  )
}
