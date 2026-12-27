/** What the inner pages need from the design. */
import './professional.css'
import './blocks.css'
import type { ReactNode } from 'react'
import type { ArtName } from '@/site/art'
import { scene } from './assets'

export { default as Questions } from './components/profile/Questions'
export { default as Shell } from './components/Shell'

const sculptures: Record<ArtName, string> = {
  anonymous: 'anon',
  bench: 'buddy-pair',
  books: 'books',
  call: 'voice',
  campus: 'books',
  chat: 'chat',
  city: 'city',
  desk: 'plant',
  door: 'door',
  government: 'columns',
  growth: 'plant',
  kites: 'umbrella',
  letter: 'shield',
  medal: 'medal',
  office: 'desk',
  room: 'arches',
  school: 'school',
  tea: 'tea',
  umbrella: 'letter',
  video: 'video',
}

export const button = {
  main: 'pr-btn',
  light: 'pr-btn pr-btn-light',
  quiet: 'pr-btn pr-btn-quiet',
}

export const formClass = {
  form: 'pr-form',
  field: 'pr-field',
  input: 'pr-input',
  topics: 'pr-topics',
  full: 'pr-full',
}

export function Artwork({ name }: { name: ArtName }) {
  return <img className="b-sculpture" src={scene(sculptures[name])} alt="" loading="lazy" />
}

export function OpeningArt({ name }: { name: ArtName }) {
  return <img className="b-opening-art" src={scene(sculptures[name])} alt="" fetchPriority="high" />
}

interface ClosingProps {
  id?: string
  title: string
  children: ReactNode
}

/** The round window, with the last invitation of the page beside it. */
export function Closing({ id, title, children }: ClosingProps) {
  return (
    <section id={id} className="pr-panel b-closing">
      <img src={scene('moon-side')} alt="" loading="lazy" />
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}
