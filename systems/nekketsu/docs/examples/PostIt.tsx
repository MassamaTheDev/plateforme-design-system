import { PostIt } from '@nekketsu/ui'

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <PostIt>I design interfaces, shape design systems, and ship the front-end when a project needs it.</PostIt>
      <PostIt tone="blue" heading="Currently" rows={[
        { glyph: 'work', title: 'Open to work', text: 'UI/UX, product design and art direction.' },
        { glyph: 'spark', title: 'Studying UI design', text: 'GOBELINS Paris, 2026-2027.' },
        { glyph: 'location', title: 'Based in Paris', text: 'French and English.' },
      ]} />
    </div>
  )
}
