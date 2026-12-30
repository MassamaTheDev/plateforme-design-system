import close from '../assets/close.svg'
import sidebar from '../assets/sidebar.svg'
import { WindowControls } from '../atoms/WindowControls'

export type WindowBarProps = {
  title: string
  option?: 'site' | 'deck'
  onClose?: () => void
  className?: string
}

/** site : deux pastilles, titre centré. deck : version des présentations. */
export function WindowBar({ title, option = 'site', onClose, className = '' }: WindowBarProps) {
  if (option === 'site')
    return (
      <div className={`relative flex h-11 w-full max-w-[420px] items-center justify-center font-sans ${className}`}>
        <WindowControls buttons={2} onClose={onClose} className="absolute left-4" />
        <p className="max-w-[220px] truncate text-[14px] leading-[1.3] font-semibold text-(--color-fg)">{title}</p>
      </div>
    )
  return (
    <div className={`flex h-[43px] w-full max-w-[720px] items-center justify-between bg-white p-[10px] font-sans ${className}`}>
      <div className="hidden items-center gap-[15px] sm:flex">
        <WindowControls onClose={onClose} />
        <img src={sidebar} alt="" className="size-[17px]" />
        <p className="text-[16px] leading-[22.4px] tracking-[-0.64px] text-[#575757]">{title}</p>
      </div>
      <button type="button" aria-label="Close" onClick={onClose} className="ml-auto cursor-pointer sm:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-action)">
        <img src={close} alt="" className="size-[30px]" />
      </button>
    </div>
  )
}
