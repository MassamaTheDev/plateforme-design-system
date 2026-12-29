import { figmaUrl, type Entry } from './catalog'
import { Preview } from './Preview'

export function ComponentPage({ entry }: { entry: Entry }) {
  const names = entry.components.map((c) => c.name)
  return (
    <article className="flex flex-col gap-2xl">
      <header className="flex flex-col gap-sm">
        <h1 className="type-h2">{entry.name}</h1>
        <p className="type-body max-w-[720px]">{entry.components[0]?.description}</p>
        <p className="type-small">
          Dans Figma :{' '}
          <a href={figmaUrl(entry.figmaNode)} target="_blank" rel="noreferrer" className="text-link underline">
            {entry.figma}
          </a>
        </p>
        <p>
          <code>{`import { ${names.join(', ')} } from '@pauglam/ui'`}</code>
        </p>
      </header>

      {entry.examples.map((example) => (
        // Modal s'ouvre par-dessus la page : une iframe la couperait.
        <Preview key={example.id} example={example} framed={entry.level === 'Modules' && entry.name !== 'Modal'} bleed={['Header', 'Footer', 'CtaBanner'].includes(entry.name)} />
      ))}

      {entry.notes.length > 0 && (
        <section className="prose">
          <h2 className="type-h3">À savoir</h2>
          <ul>
            {entry.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      {entry.components.map((component) => (
        <section key={component.name} className="flex flex-col gap-md">
          <div>
            <h2 className="type-h3">Props de {component.name}</h2>
            {component !== entry.components[0] && <p className="type-body">{component.description}</p>}
          </div>
          {component.props.length === 0 ? (
            <p className="type-body">Aucune prop propre à ce composant.</p>
          ) : (
            <dl className="border-t border-neutral-200">
              {component.props.map((prop) => (
                <div key={prop.name} className="grid gap-x-lg gap-y-2xs border-b border-neutral-200 py-3 desktop:grid-cols-[220px_1fr]">
                  <dt className="type-strong">
                    <code>{prop.name}</code>
                    {prop.required && <span className="type-small ml-sm text-error">requis</span>}
                  </dt>
                  <dd className="flex min-w-0 flex-col gap-2xs">
                    {prop.description && <p className="type-body">{prop.description}</p>}
                    <p className="type-small">
                      <code>{prop.type}</code>
                      {prop.defaultValue && (
                        <>
                          {' '}
                          par défaut <code>{prop.defaultValue}</code>
                        </>
                      )}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      ))}
    </article>
  )
}
