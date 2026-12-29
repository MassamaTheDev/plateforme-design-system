import type { ReactNode } from 'react'
import type { Component } from './types'

export function PageHeader({ index, title, children }: { index?: string; title: string; children?: ReactNode }) {
  return (
    <header className="grid gap-x-8 gap-y-3 border-t border-line pt-6 lg:grid-cols-[1fr_minmax(0,440px)]">
      <h1 className="flex items-baseline gap-3 self-start">
        {index && <span className="font-mono text-xs text-muted">{index} /</span>}
        <span className="title text-[28px]">{title}</span>
      </h1>
      <div className="text-muted">{children}</div>
    </header>
  )
}

export function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="grid items-baseline gap-x-8 gap-y-1 lg:grid-cols-[1fr_minmax(0,440px)]">
        <h2 className="text-base font-bold">{title}</h2>
        {note && <p className="text-[13px] text-subtle">{note}</p>}
      </div>
      {children}
    </section>
  )
}

const states = { ready: 'Ready', 'design-only': 'Design ready, code coming', 'code-only': 'Code ready, design coming' }

export function Status({ of }: { of: Component['status'] }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${of === 'ready' ? 'bg-ok-soft' : 'bg-warn-soft'}`}>{states[of]}</span>
}
