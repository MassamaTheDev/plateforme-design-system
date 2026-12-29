import type { Block, Page, System } from './types'
import { PageHeader, Section } from './ui'

function Cell({ value }: { value: string }) {
  const color = /^(#[0-9a-f]{6})(?: (\d+)%)?$/i.exec(value)
  if (!color) return value
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden="true" className="size-5 shrink-0 rounded-md border border-line" style={{ background: color[1], opacity: color[2] ? Number(color[2]) / 100 : 1 }} />
      {value}
    </span>
  )
}

function Content({ block, folder }: { block: Block; folder: string }) {
  switch (block.type) {
    case 'cards':
      return (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6">
          {block.items.map((item) => (
            <li key={item.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="title text-[22px]">{item.title}</h3>
              {item.meta && <p className="mt-2 font-mono text-[13px]">{item.meta}</p>}
              <p className="mt-2 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      )
    case 'swatches':
      return (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6">
          {block.items.map((item) => (
            <li key={item.name}>
              <div className="h-28 rounded-xl border border-line" style={{ background: item.value }} />
              <p className="mt-1.5 font-bold">{item.name}</p>
              <p className="font-mono text-[13px]">{item.value}</p>
              <p className="text-[13px]">{item.use}</p>
            </li>
          ))}
        </ul>
      )
    case 'table':
      return (
        <div tabIndex={0} role="region" aria-label={block.title} className="overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full text-left font-mono text-[13px]">
            <thead className="bg-mist font-sans">
              <tr>{block.head.map((cell) => <th key={cell} scope="col" className="px-4 py-2.5 font-bold">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join()} className="border-t border-line">
                  {row.map((cell, i) => <td key={i} className="px-4 py-2"><Cell value={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'figure':
      // shortcut: captures de la maquette, remplacées par de vrais composants quand leur code arrivera.
      return (
        <div className="flex flex-col gap-3">
          {block.images.map((image, i) => (
            <img key={image} src={folder + image} loading="lazy" alt={`${block.title}${block.images.length > 1 ? `, ${i + 1} of ${block.images.length}` : ''}. ${block.note ?? ''}`} className="w-full rounded-xl" />
          ))}
        </div>
      )
    case 'usage':
      return (
        <ul className="grid gap-6 sm:grid-cols-2">
          {block.items.map((item) => (
            <li key={item.image}>
              <figure>
                <img src={folder + item.image} loading="lazy" alt="" className="w-full rounded-lg" />
                <figcaption className="mt-3 text-[13px]">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )
  }
}

export function Blocks({ system, blocks }: { system: System; blocks: Block[] }) {
  return blocks.map((block, i) => (
    <Section key={block.title + i} title={block.title} note={block.note}>
      <Content block={block} folder={`systems/${system.slug}/design/`} />
    </Section>
  ))
}

export function GuidePage({ system, page, index }: { system: System; page: Page; index: string }) {
  return (
    <article className="flex flex-col gap-12">
      <PageHeader index={index} title={page.title}>
        <p>{page.lead}</p>
      </PageHeader>
      <Blocks system={system} blocks={page.blocks} />
    </article>
  )
}
