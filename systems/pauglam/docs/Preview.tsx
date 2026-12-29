import { useCallback, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '../src/cx'
import type { Example } from './catalog'
import { Code } from './Code'

const widths = { desktop: 1280, mobile: 390 }

/** Rend son contenu dans une iframe : les media queries y voient la largeur choisie, pas celle de la page. */
function Frame({ device, children }: { device: keyof typeof widths; children: ReactNode }) {
  const [body, setBody] = useState<HTMLElement | null>(null)
  const [height, setHeight] = useState(200)
  const [scale, setScale] = useState(1)
  const [blocked, setBlocked] = useState(false)
  const observers = useRef<ResizeObserver[]>([])
  const width = widths[device]

  const holder = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const observer = new ResizeObserver(() => setScale(Math.min(1, node.clientWidth / width)))
    observer.observe(node)
    return () => observer.disconnect()
  }, [width])

  const load = (frame: HTMLIFrameElement | null) => {
    if (!frame) return
    const doc = frame.contentDocument
    // Certains hébergeurs isolent les iframes : on affiche alors l'aperçu dans la page.
    if (!doc) return setBlocked(true)
    if (doc.body.dataset.ready) return
    doc.body.dataset.ready = 'true'
    doc.documentElement.lang = 'fr'
    for (const style of document.querySelectorAll('style, link[rel=stylesheet]')) doc.head.append(style.cloneNode(true))
    doc.body.style.cssText = 'margin:0;background:transparent;overflow:hidden'
    const observer = new ResizeObserver(() => setHeight(Math.max(40, doc.body.offsetHeight)))
    observer.observe(doc.body)
    observers.current.push(observer)
    setBody(doc.body)
  }

  if (blocked) return children
  return (
    <div ref={holder} className="w-full">
      <div className="mx-auto overflow-hidden" style={{ width: width * scale, height: height * scale }}>
        <iframe
          key={device}
          title={`Aperçu ${device}`}
          ref={load}
          onLoad={(event) => load(event.currentTarget)}
          style={{ width, height, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0, display: 'block' }}
        />
      </div>
      {body && createPortal(children, body)}
    </div>
  )
}

/** Exemple interactif : aperçu, choix de l'écran et code. */
export function Preview({ example, framed, bleed }: { example: Example; framed: boolean; /** Sans marge : le module va d'un bord à l'autre de l'écran. */ bleed: boolean }) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')
  const [showCode, setShowCode] = useState(false)
  const { Component } = example
  const inline = device === 'desktop' && !framed
  const content = (
    <div className={cx('flex gap-lg', framed ? 'flex-col' : 'flex-wrap items-center', !bleed && 'p-md desktop:p-lg')}>
      <Component />
    </div>
  )
  const tab = (active: boolean) => cx('type-small min-h-9 rounded-xs px-3', active ? 'bg-pink-light' : 'hover:bg-pink-50')
  return (
    <section className="flex flex-col gap-sm">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <h2 className="type-strong">{example.title}</h2>
        <div className="flex gap-xs">
          <button type="button" aria-pressed={device === 'desktop'} className={tab(device === 'desktop')} onClick={() => setDevice('desktop')}>
            Desktop
          </button>
          <button type="button" aria-pressed={device === 'mobile'} className={tab(device === 'mobile')} onClick={() => setDevice('mobile')}>
            Mobile
          </button>
          <button type="button" aria-expanded={showCode} className={tab(showCode)} onClick={() => setShowCode(!showCode)}>
            Code
          </button>
        </div>
      </div>
      <div className={cx('rounded-lg border border-neutral-200 bg-white', !inline && 'overflow-hidden', device === 'mobile' && 'bg-neutral-50 py-md')}>
        {inline ? content : <Frame key={device} device={device}><div className="bg-white">{content}</div></Frame>}
      </div>
      {showCode && <Code>{example.code}</Code>}
    </section>
  )
}
