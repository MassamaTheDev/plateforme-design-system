import { useEffect, useRef, useState } from 'react'
import type { Component } from './types'

type PreviewProps = {
  slug: string
  component: Pick<Component, 'name' | 'wide' | 'bleed' | 'minHeight'>
  example: { id: string; title: string }
  device?: 'desktop' | 'mobile'
}

/** Le composant dans son propre cadre : ses styles et ses tailles d'écran ne se mélangent pas à ceux de la plateforme. */
export function Preview({ slug, component, example, device = 'desktop' }: PreviewProps) {
  const holder = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [room, setRoom] = useState(0)
  const [content, setContent] = useState(120)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width))
    observer.observe(holder.current!)
    const onMessage = (event: MessageEvent) => {
      if (event.source === frame.current?.contentWindow && typeof event.data?.previewHeight === 'number') setContent(event.data.previewHeight)
    }
    addEventListener('message', onMessage)
    return () => {
      observer.disconnect()
      removeEventListener('message', onMessage)
    }
  }, [])

  // Sous 1024 px, un composant prend sa forme mobile : le cadre garde donc cette largeur et se réduit à l'affichage.
  const width = device === 'mobile' ? 390 : Math.max(room, component.wide ? 1280 : 1024)
  const height = Math.max(content, component.minHeight ?? 0)
  const scale = Math.min(1, room / width)
  const flags = [component.wide && 'wide', component.bleed && 'bleed'].filter(Boolean)
  return (
    <div ref={holder} className="w-full">
      {room > 0 && (
        <div className="mx-auto overflow-hidden bg-white" style={{ width: width * scale, height: height * scale }}>
          <iframe ref={frame} loading="lazy" title={`${component.name}, ${example.title}, ${device === 'mobile' ? 'mobile' : 'ordinateur'}`}
            src={`systems/${slug}/preview.html#${[component.name, example.id, ...flags].join('/')}`}
            style={{ width, height, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0 }} />
        </div>
      )}
    </div>
  )
}
