import { AccordionItem } from '@pauglam/ui'

const answer = "Rangez-le sur un support drainant, à l'abri de l'eau stagnante : il durera plusieurs semaines de plus."

/** Trois styles */
export function Looks() {
  return (
    <div className="flex w-full max-w-[480px] flex-col gap-md">
      <AccordionItem question="Style lines">{answer}</AccordionItem>
      <AccordionItem look="text" question="Style text">{answer}</AccordionItem>
      <AccordionItem look="bars" question="Style bars" defaultOpen>{answer}</AccordionItem>
    </div>
  )
}
