import { NoteItem } from '@nekketsu/ui'
import image from '../../src/assets/cards/note.jpg'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <NoteItem heading="Creative thinking" date="8:12 AM" content="I work backwards from the message before opening the tool." image={image} />
    </div>
  )
}
