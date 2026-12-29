import type { ReactNode } from 'react'
import type { Component } from './types'

export function PageHeader({ index, title, children }: { index?: string; title: string; children?: ReactNode }) {
  return (
    <header className="grid gap-x-8 gap-y-3 border-t border-line pt-8 lg:grid-cols-[1fr_minmax(0,420px)]">
      <h1 className="flex items-baseline gap-3">
        {index && <span className="font-mono text-xs text-muted">{index} /</span>}
        <span className="title text-[44px]">{title}</span>
      </h1>
      <div className="text-muted">{children}</div>
    </header>
  )
}

export function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8">
        <h2 className="text-base font-bold">{title}</h2>
        {note && <p className="text-sm text-muted">{note}</p>}
      </div>
      {children}
    </section>
  )
}

const states = { ready: 'Prêt', 'design-only': 'Design prêt, code à venir', 'code-only': 'Code prêt, design à venir' }

export function Status({ of }: { of: Component['status'] }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${of === 'ready' ? 'bg-ok-soft' : 'bg-warn-soft'}`}>{states[of]}</span>
}
