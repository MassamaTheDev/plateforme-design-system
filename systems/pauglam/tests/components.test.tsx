import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { useState } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { Button, Carousel, Dropdown, Field, passwordStrength, Price, PriceRange, QuantityInput, SearchField, Tabs, TextArea } from '../src'
import { catalog } from '../docs/catalog'
import { nextActive } from '../src/blocs/listKeys'

// jsdom n'implémente ni <dialog> ni scrollTo.
HTMLDialogElement.prototype.showModal ??= function () { this.open = true }
HTMLDialogElement.prototype.close ??= function () { this.open = false }

afterEach(cleanup)

describe('tous les exemples de la documentation', () => {
  for (const entry of catalog) {
    for (const { id, Component } of entry.examples) {
      test(`${entry.name} : ${id} s'affiche sans défaut d'accessibilité`, async () => {
        const { container } = render(<Component />)
        // Les contrastes et les repères de page demandent un vrai navigateur ou une page entière (jsdom ignore le CSS).
        const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false }, 'landmark-unique': { enabled: false } } })
        expect(violations.map((v) => `${v.id} : ${v.nodes[0].html}`)).toEqual([])
      })
    }
    test(`${entry.name} : chaque prop est documentée`, () => {
      expect(entry.components.length).toBeGreaterThan(0)
      expect(entry.components[0].description).not.toBe('')
      const missing = entry.components.flatMap((c) => c.props.filter((p) => !p.description).map((p) => `${c.name}.${p.name}`))
      expect(missing).toEqual([])
    })
  }
})

describe('comportements', () => {
  test('Button : loading bloque le clic, href rend un lien', async () => {
    const onClick = vi.fn()
    render(<><Button loading onClick={onClick}>Payer</Button><Button href="/boutique">Boutique</Button></>)
    screen.getByRole('button', { name: /Payer/ }).click()
    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByRole('link', { name: 'Boutique' }).getAttribute('href')).toBe('/boutique')
  })

  test('QuantityInput : s’arrête aux bornes', async () => {
    const onChange = vi.fn()
    render(<QuantityInput value={3} min={0} max={3} onChange={onChange} />)
    expect(screen.getByRole('button', { name: 'Ajouter un article' })).toHaveProperty('disabled', true)
    await userEvent.click(screen.getByRole('button', { name: 'Retirer un article' }))
    expect(onChange).toHaveBeenCalledWith(2)
  })

  test('Price : format français', () => {
    render(<Price amount={1234.5} />)
    expect(screen.getByText(/1.234,50.€/)).toBeTruthy()
  })

  test('Field : relie le message d’erreur au champ', () => {
    render(<Field label="E-mail" error="Adresse invalide" />)
    const input = screen.getByLabelText('E-mail')
    expect(document.getElementById(input.getAttribute('aria-describedby')!)?.textContent).toBe('Adresse invalide')
  })

  test('TextArea : signale le dépassement sans bloquer', async () => {
    render(<TextArea label="Message" maxLength={3} />)
    await userEvent.type(screen.getByLabelText('Message'), 'abcd')
    expect(screen.getByLabelText('Message')).toHaveProperty('value', 'abcd')
    expect(screen.getByText('Le message dépasse 3 caractères')).toBeTruthy()
  })

  test('Dropdown : clavier, choix simple', async () => {
    function Demo() {
      const [value, setValue] = useState('France')
      return <Dropdown label="Pays" options={['France', 'Espagne', 'Belgique']} value={value} onChange={setValue} />
    }
    render(<Demo />)
    const trigger = screen.getByRole('button')
    trigger.focus()
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}')
    expect(trigger.textContent).toBe('Espagne')
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  test('Dropdown : recherche sans accent, choix multiple, Échap', async () => {
    const onChange = vi.fn()
    render(<Dropdown multiple searchable label="Parfums" options={['Rose', 'Karité']} value={['Rose']} onChange={onChange} />)
    await userEvent.click(screen.getByRole('button'))
    await userEvent.type(screen.getByRole('combobox'), 'karite{Enter}')
    expect(onChange).toHaveBeenCalledWith(['Rose', 'Karité'])
    await userEvent.type(screen.getByRole('combobox'), 'zzz')
    expect(screen.getByText('Aucun résultat')).toBeTruthy()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  test('SearchField : choisit une suggestion au clavier', async () => {
    const onSearch = vi.fn()
    function Demo() {
      const [value, setValue] = useState('')
      return <SearchField value={value} onChange={setValue} onSearch={onSearch} suggestions={['savon rose', 'savon avoine']} />
    }
    render(<Demo />)
    await userEvent.type(screen.getByRole('combobox'), 'sav{ArrowDown}{ArrowDown}{Enter}')
    expect(onSearch).toHaveBeenCalledWith('savon avoine')
  })

  test('PriceRange : signale un minimum trop grand', () => {
    render(<PriceRange value={[75, 25]} onChange={() => {}} />)
    expect(screen.getByRole('alert').textContent).toContain('minimum')
  })

  test('Tabs : flèches du clavier, avec retour au début', async () => {
    render(<Tabs label="Produit" items={[{ id: 'a', label: 'A', content: 'un' }, { id: 'b', label: 'B', content: 'deux' }]} />)
    screen.getByRole('tab', { name: 'A' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tabpanel').textContent).toBe('deux')
    await userEvent.keyboard('{ArrowRight}')
    expect(document.activeElement?.textContent).toBe('A')
  })

  test('Carousel : un point par carte', () => {
    render(<Carousel label="Avis"><p>1</p><p>2</p></Carousel>)
    expect(within(screen.getByRole('region', { name: 'Avis' })).getAllByRole('button', { name: /Aller à/ })).toHaveLength(2)
  })
})

describe('fonctions', () => {
  test('nextActive : boucle aux deux bouts', () => {
    expect(nextActive('ArrowDown', 2, 3)).toBe(0)
    expect(nextActive('ArrowUp', 0, 3)).toBe(2)
    expect(nextActive('ArrowUp', -1, 3)).toBe(2)
    expect(nextActive('a', 0, 3)).toBeNull()
    expect(nextActive('ArrowDown', 0, 0)).toBeNull()
  })

  test('passwordStrength', () => {
    expect(passwordStrength('savon')).toBe(0)
    expect(passwordStrength('savon2024')).toBe(1)
    expect(passwordStrength('Savon-2024')).toBe(2)
  })
})
