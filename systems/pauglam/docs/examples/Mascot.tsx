import { Mascot, mascotExpressions } from '@pauglam/ui'

/** Les 18 expressions */
export function All() {
  return mascotExpressions.map((expression) => (
    <span key={expression} className="type-small flex w-24 flex-col items-center gap-xs">
      <Mascot expression={expression} size={72} />
      {expression}
    </span>
  ))
}
