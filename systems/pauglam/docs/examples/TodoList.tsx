import { useState } from 'react'
import { TodoList } from '@pauglam/ui'

/** Tâches du jour */
export function Filled() {
  const [items, setItems] = useState([
    { id: '1', task: 'Expédier la commande PG-2048', due: "Échéance aujourd'hui", urgent: true, done: false },
    { id: '2', task: 'Valider 3 avis en attente', due: 'Échéance demain', done: false },
    { id: '3', task: 'Mettre à jour la page Livraison', done: true },
  ])
  return (
    <TodoList
      title="À faire aujourd'hui"
      items={items}
      onToggle={(id, done) => setItems(items.map((item) => (item.id === id ? { ...item, done } : item)))}
      onOpen={() => {}}
    />
  )
}

/** Liste vide */
export function Empty() {
  return <TodoList title="À faire aujourd'hui" items={[]} onToggle={() => {}} />
}
