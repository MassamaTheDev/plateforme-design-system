import { useState } from 'react'
import { Code, CopyButton } from './Code'
import type { Opinion } from './feedback'
import { Preview } from './Preview'
import type { Component, Example, System, View } from './types'
import { PageHeader, Section, Status } from './ui'

function ExampleCard({ system, component, example, view }: { system: System; component: Component; example: Example; view: View }) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>(() => (matchMedia('(max-width: 640px)').matches ? 'mobile' : 'desktop'))
  const [open, setOpen] = useState(view === 'dev')
  return (
    <Section title={example.title}>
      <div className="flex flex-col gap-3">
        <div className="rounded-lg border border-line bg-mist p-3 sm:p-4">
          <Preview slug={system.slug} component={component} example={example} device={device} />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {(['desktop', 'mobile'] as const).map((d) => (
            <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}
              className={`min-h-11 rounded-md px-4 ${device === d ? 'bg-white font-medium ring-1 ring-line' : 'text-muted hover:text-ink'}`}>
              {d === 'desktop' ? 'Ordinateur' : 'Mobile'}
            </button>
          ))}
          <span className="grow" />
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-11 rounded-md px-4 text-muted hover:text-ink">
            {open ? 'Masquer le code' : 'Voir le code'}
          </button>
          {!open && <CopyButton text={example.react} label="Copier le code" className="min-h-11 rounded-md bg-brand px-4 font-medium text-ink hover:bg-brand-dark" />}
        </div>
        {open && <Code tabs={[{ label: 'React', code: example.react }, { label: 'HTML', code: example.html }]} />}
      </div>
    </Section>
  )
}

function OpinionBox({ name, opinion, onChange }: { name: string; opinion?: Opinion; onChange: (opinion?: Opinion) => void }) {
  const choice = (ok: boolean) => `btn border ${opinion?.ok === ok ? (ok ? 'border-ok bg-ok-soft' : 'border-brand bg-brand-soft') : 'border-line bg-white hover:border-ink'}`
  const pick = (ok: boolean) => onChange(opinion?.ok === ok ? undefined : { ok, note: opinion?.note ?? '' })
  return (
    <section className="flex flex-col gap-4 rounded-xl bg-white p-6 ring-1 ring-line">
      <h2 className="title text-[28px]">Ce composant vous convient ?</h2>
      <div className="flex flex-wrap gap-3">
        <button type="button" aria-pressed={opinion?.ok === true} onClick={() => pick(true)} className={choice(true)}>Je valide</button>
        <button type="button" aria-pressed={opinion?.ok === false} onClick={() => pick(false)} className={choice(false)}>Je demande un changement</button>
      </div>
      {opinion?.ok === false && (
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Que faut-il changer ?
          <textarea id={`note-${name}`} rows={3} value={opinion.note} onChange={(e) => onChange({ ok: false, note: e.target.value })}
            className="rounded-md border border-muted p-3 text-base font-normal" />
        </label>
      )}
      <p className="text-sm text-muted">Votre avis est gardé dans ce navigateur. Envoyez l'ensemble depuis la page Présentation.</p>
    </section>
  )
}

export function ComponentPage({ system, component, index, view, opinion, onOpinion }: {
  system: System
  component: Component
  index: string
  view: View
  opinion?: Opinion
  onOpinion: (opinion?: Opinion) => void
}) {
  const dev = view === 'dev'
  return (
    <article className="flex flex-col gap-12">
      <PageHeader index={index} title={component.name}>
        <p>{component.description}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Status of={component.status} />
          {component.node && (
            <a href={`${system.figma}?node-id=${component.node.replace(':', '-')}`} target="_blank" rel="noreferrer" className="text-link underline">
              Ouvrir dans Figma
            </a>
          )}
        </p>
      </PageHeader>

      {component.image && component.status === 'design-only' && (
        <Section title="Design" note="Le code arrive ensuite.">
          <img src={`systems/${system.slug}/design/${component.image}`} alt={`Design du composant ${component.name}`} className="rounded-lg border border-line bg-white" />
        </Section>
      )}

      {component.examples.map((example) => (
        <ExampleCard key={example.id + view} system={system} component={component} example={example} view={view} />
      ))}

      {component.notes && (
        <Section title="À savoir">
          <ul className="flex max-w-[70ch] list-disc flex-col gap-2 pl-5 marker:text-brand">
            {component.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </Section>
      )}

      {!dev && <OpinionBox name={component.name} opinion={opinion} onChange={onOpinion} />}

      {dev && component.docs.filter((d) => d.props.length > 0).map((doc) => (
        <Section key={doc.name} title={`Props de ${doc.name}`}>
          <dl className="border-t border-line">
            {doc.props.map((prop) => (
              <div key={prop.name} className="grid gap-x-8 gap-y-1 border-b border-line py-3 md:grid-cols-[200px_minmax(0,1fr)]">
                <dt className="font-mono text-sm font-medium">{prop.name}{prop.required && <span className="ml-2 font-sans text-link">requis</span>}</dt>
                <dd>
                  <p>{prop.description}</p>
                  <p className="font-mono text-[13px] break-words text-muted">{prop.type}{prop.defaultValue && `, par défaut ${prop.defaultValue}`}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      ))}

      {dev && component.files.length > 0 && (
        <Section title="Code source" note={component.files.length > 1 ? `Ce composant utilise ${component.files.length - 1} autre${component.files.length > 2 ? 's' : ''} fichier${component.files.length > 2 ? 's' : ''}.` : undefined}>
          <Code tabs={component.files.map((file) => ({ label: file.split('/').at(-1)!, code: system.sources[file] }))} />
        </Section>
      )}
    </article>
  )
}
