import { useState } from 'react'

export function CopyButton({ text, label = 'Copy', className = '' }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('done')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 1800)
  }
  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{{ idle: label, done: 'Copied', failed: 'Copy refused' }[state]}</span>
    </button>
  )
}

/** Un ou plusieurs morceaux de code, avec un onglet chacun. */
export function Code({ tabs }: { tabs: { label: string; code: string }[] }) {
  const [current, setCurrent] = useState(0)
  const { code } = tabs[current] ?? tabs[0]
  return (
    <div className="overflow-hidden rounded-lg bg-inverse text-paper">
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pr-2 pl-2">
        <div className="flex min-w-0 overflow-x-auto">
          {tabs.map((tab, i) => (
            <button key={tab.label} type="button" aria-pressed={tabs.length > 1 ? i === current : undefined} onClick={() => setCurrent(i)}
              className={`min-h-11 shrink-0 border-b-2 px-3 font-mono text-[13px] -outline-offset-2 ${tabs.length > 1 && i === current ? 'border-brand' : 'border-transparent text-line hover:text-white'}`}>
              {tab.label}
            </button>
          ))}
        </div>
        <CopyButton text={code} className="min-h-9 shrink-0 rounded-sm bg-brand px-4 text-sm font-medium text-ink hover:bg-white" />
      </div>
      <pre tabIndex={0} className="max-h-[420px] overflow-auto p-4 font-mono text-[13px] leading-5 -outline-offset-2">
        <code>{code}</code>
      </pre>
    </div>
  )
}
