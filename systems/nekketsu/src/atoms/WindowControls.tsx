import close from '../assets/window-close.svg'
import maximize from '../assets/window-maximize.svg'
import minimize from '../assets/window-minimize.svg'

const controls = [
  { label: 'Close', color: 'bg-[#ec6a5e]', glyph: close },
  { label: 'Minimize', color: 'bg-[#f5be4f]', glyph: minimize },
  { label: 'Maximize', color: 'bg-[#62c554]', glyph: maximize },
]

export type WindowControlsProps = {
  buttons?: 2 | 3
  onClose?: () => void
  onMinimize?: () => void
  onMaximize?: () => void
  className?: string
}

/** Au survol du groupe, chaque pastille montre son symbole. */
export function WindowControls({ buttons = 3, onClose, onMinimize, onMaximize, className = '' }: WindowControlsProps) {
  const actions = [onClose, onMinimize, onMaximize]
  return (
    <div className={`group flex gap-2 ${className}`}>
      {controls.slice(0, buttons).map(({ label, color, glyph }, i) => (
        <button key={label} type="button" aria-label={label} onClick={actions[i]} className={`relative size-3 cursor-pointer rounded-full p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-action) ${color}`}>
          <img src={glyph} alt="" className="absolute inset-0 size-3 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100" />
        </button>
      ))}
    </div>
  )
}
