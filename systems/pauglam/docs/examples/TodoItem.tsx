import { useState } from 'react'
import { TodoItem } from '@pauglam/ui'

/** À faire, urgente, terminée */
export function States() {
  const [done, setDone] = useState([false, false, true])
  const toggle = (index: number) => (value: boolean) => setDone(done.map((d, i) => (i === index ? value : d)))
  return (
    <div className="w-full max-w-[510px]">
      <TodoItem task="Expédier la commande PG-2048" due="Échéance aujourd'hui" done={done[0]} onToggle={toggle(0)} onOpen={() => {}} />
      <TodoItem task="Répondre à l'avis signalé" due="En retard depuis hier" urgent done={done[1]} onToggle={toggle(1)} onOpen={() => {}} />
      <TodoItem task="Mettre à jour la page Livraison" done={done[2]} onToggle={toggle(2)} />
    </div>
  )
}
