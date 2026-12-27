/**
 * The building blocks of the inner pages. How they look is set in `src/professional`, in `blocks.css` and `kit.tsx`.
 */
import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useInView } from 'framer-motion'
import { Check, Play, X } from 'lucide-react'
import { Artwork, button, OpeningArt, Shell } from '@/professional/kit'
import { Button } from '@/components/ui/button'
import type { PriceTier, Testimonial } from '@/data/organizations'
import { videoStories } from '@/data/videos'
import Figure from '@/shared/Figure'
import SiteLink from '@/shared/SiteLink'
import Stars from '@/shared/Stars'
import type { ArtName } from './art'

export interface Action {
  label: string
  href: string
}
export interface Point {
  title: string
  text: string
  art?: ArtName
  label?: string
  points?: string[]
}

/** Addresses on this page or this site go through the router; `SiteLink` expects the full address. */
const toSite = (href: string) => (href.startsWith('/') ? `https://www.panhacare.com${href}` : href)

interface ToProps {
  href: string
  className?: string
  children: ReactNode
}

export function To({ href, className, children }: ToProps) {
  return (
    <SiteLink href={toSite(href)} className={className}>
      {children}
    </SiteLink>
  )
}

/** The page frame: header, content, footer. `current` names the menu entry it belongs to. */
export function Page({ current = '', children }: { current?: string; children: ReactNode }) {
  return <Shell current={current}>{children}</Shell>
}

export function Actions({ items, isLight = false }: { items: Action[]; isLight?: boolean }) {
  return (
    <div className="b-actions">
      {items.map((item, index) => (
        <Button
          key={item.label}
          asChild
          className={index === 0 ? (isLight ? button.light : button.main) : button.quiet}
        >
          <To href={item.href}>{item.label}</To>
        </Button>
      ))}
    </div>
  )
}

interface OpeningProps {
  title: ReactNode
  art: ArtName
  badge?: string
  /** Pages above this one, then the name of this one. */
  crumbs?: (Action | string)[]
  children?: ReactNode
}

/** The top of a page: its title next to a picture. */
export function Opening({ title, art, badge, crumbs, children }: OpeningProps) {
  return (
    <section className={`b-opening art-${art}`}>
      <div className="b-opening-copy">
        {crumbs && (
          <nav aria-label="Breadcrumb">
            {crumbs.map((crumb) =>
              typeof crumb === 'string' ? (
                <span key={crumb} aria-current="page">
                  {crumb}
                </span>
              ) : (
                <To key={crumb.label} href={crumb.href}>
                  {crumb.label}
                </To>
              ),
            )}
          </nav>
        )}
        {badge && <p className="b-badge">{badge}</p>}
        <h1>{title}</h1>
        {children}
      </div>
      <OpeningArt name={art} />
    </section>
  )
}

interface SectionProps {
  id?: string
  title?: ReactNode
  text?: ReactNode
  /** A short remark under the heading. */
  label?: string
  /** `wall` and `night` set the section on a ground of its own. */
  tone?: 'plain' | 'wall' | 'night'
  /** Puts the heading beside the content instead of above it. */
  isSplit?: boolean
  children?: ReactNode
}

export function Section({ id, title, text, label, tone = 'plain', isSplit = false, children }: SectionProps) {
  return (
    <section id={id} className={`b-section is-${tone} ${isSplit ? 'is-split' : ''}`}>
      <div className="b-wrap">
        {(title || text) && (
          <header className="b-head">
            {title && <h2>{title}</h2>}
            {text && <p>{text}</p>}
            {label && <p className="b-label">{label}</p>}
          </header>
        )}
        {children && <div className="b-body">{children}</div>}
      </div>
    </section>
  )
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="b-checks">
      {items.map((item) => (
        <li key={item}>
          <Check size="1.25rem" strokeWidth={2.3} />
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Points({ items }: { items: Point[] }) {
  return (
    <ul className={`b-points ${items[0].art ? 'has-art' : ''}`} data-count={items.length}>
      {items.map((item) => (
        <li key={item.title}>
          {item.art && <Artwork name={item.art} />}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.label && <p className="b-label">{item.label}</p>}
          {item.points && <Checks items={item.points} />}
        </li>
      ))}
    </ul>
  )
}

export function Figures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="b-figures" data-count={items.length}>
      {items.map((item) => (
        <div key={item.label}>
          <Figure value={item.value} />
          <dt>{item.label}</dt>
        </div>
      ))}
    </dl>
  )
}

interface MetersProps {
  title: string
  text: string
  status?: string
  items: { label: string; value: string; percent: number }[]
  figures?: { value: string; label: string }[]
  note?: string
}

/** A small dashboard whose bars fill up when it comes into view. */
export function Meters({ title, text, status, items, figures, note }: MetersProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isSeen = useInView(ref, { once: true, amount: 0.4 })
  return (
    <div ref={ref} className={`b-meters ${isSeen ? 'is-seen' : ''}`}>
      <header>
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        {status && <span className="b-status">{status}</span>}
      </header>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            <b>{item.value}</b>
            <i style={{ '--fill': item.percent / 100 } as CSSProperties} />
          </li>
        ))}
      </ul>
      {figures && (
        <dl>
          {figures.map((figure) => (
            <div key={figure.label}>
              <dd>{figure.value}</dd>
              <dt>{figure.label}</dt>
            </div>
          ))}
        </dl>
      )}
      {note && <p className="b-status">{note}</p>}
    </div>
  )
}

interface TableProps {
  label: string
  columns?: string[]
  rows: ReactNode[][]
  /** Marks the second column with ticks and the third with crosses. */
  hasMarks?: boolean
}

export function Table({ label, columns, rows, hasMarks = false }: TableProps) {
  return (
    <div className="compare" tabIndex={0} role="region" aria-label={label}>
      <table data-columns={rows[0].length}>
        {columns && (
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, column) =>
                column === 0 ? (
                  <th key={column} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={column}>
                    {hasMarks &&
                      (column === 1 ? (
                        <Check className="is-yes" size="1.25rem" strokeWidth={2.4} aria-label="Yes" />
                      ) : (
                        <X className="is-no" size="1.25rem" strokeWidth={2.4} aria-label="No" />
                      ))}
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Prices({ tiers }: { tiers: PriceTier[] }) {
  return (
    <ul className="b-prices">
      {tiers.map((tier) => (
        <li key={tier.name} className={tier.highlighted ? 'is-best' : ''}>
          {tier.highlighted && <span className="b-tag">Most Popular</span>}
          <h3>{tier.name}</h3>
          <p className="b-price">
            {tier.price} {tier.priceNote && <small>{tier.priceNote}</small>}
          </p>
          <p>{tier.description}</p>
          <Checks items={tier.features} />
          <Button asChild className={tier.highlighted ? button.light : button.main}>
            <a href="#book-demo">{tier.cta}</a>
          </Button>
        </li>
      ))}
    </ul>
  )
}

export function Quotes({ items }: { items: Testimonial[] }) {
  return (
    <ul className="b-quotes">
      {items.map((item) => (
        <li key={item.name}>
          <Stars count={item.rating} />
          <blockquote>“{item.quote}”</blockquote>
          <p>
            <b>{item.name}</b>
            <span>{item.designation}</span>
            <span>{item.org}</span>
          </p>
        </li>
      ))}
    </ul>
  )
}

/** Numbered, because the order matters. */
export function Steps({ items }: { items: Point[] }) {
  return (
    <ol className="b-steps" data-count={items.length}>
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          {item.text && <p>{item.text}</p>}
        </li>
      ))}
    </ol>
  )
}

export interface Card {
  title: string
  text?: string
  href: string
  art?: ArtName
  badge?: string
  /** Small line above the title. */
  label?: string
}

export function Cards({ items, cta }: { items: Card[]; cta?: string }) {
  return (
    <ul className={`b-cards ${items[0].art ? 'has-art' : ''}`} data-count={items.length}>
      {items.map((item) => (
        <li key={item.title}>
          <To href={item.href}>
            {item.art && <Artwork name={item.art} />}
            {item.badge && <span className="b-tag">{item.badge}</span>}
            {item.label && <small>{item.label}</small>}
            <h3>{item.title}</h3>
            {item.text && <p>{item.text}</p>}
            {cta && <span className="b-more">{cta}</span>}
          </To>
        </li>
      ))}
    </ul>
  )
}

/** Single words and short phrases, set large. */
export function Words({ items }: { items: string[] }) {
  return (
    <ul className="b-words">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function Links({ items }: { items: Action[] }) {
  return (
    <ul className="b-links">
      {items.map((item) => (
        <li key={item.label}>
          <To href={item.href}>{item.label}</To>
        </li>
      ))}
    </ul>
  )
}

/** Long text such as the terms or an article. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="b-wrap b-prose">{children}</div>
}

interface PhotoProps {
  src: string
  alt: string
  label?: string
  title?: string
  text?: string
}

export function Photo({ src, alt, label, title, text }: PhotoProps) {
  return (
    <figure className="b-photo">
      <img src={src} alt={alt} loading="lazy" />
      {title && (
        <figcaption>
          {label && <small>{label}</small>}
          <h3>{title}</h3>
          <p>{text}</p>
        </figcaption>
      )}
    </figure>
  )
}

interface PostersProps {
  /** Leaves out the video that is already on the page. */
  except?: string
  /** Shows what was said instead of what the video is about. */
  isQuoted?: boolean
  cta?: string
}

/** Posters of the community videos. */
export function Posters({ except, isQuoted = false, cta }: PostersProps) {
  return (
    <ul className="b-posters">
      {videoStories
        .filter((story) => story.slug !== except)
        .map((story) => (
          <li key={story.slug}>
            <To href={`/videos/${story.slug}`}>
              <span>
                <img src={story.thumbnailUrl} alt={story.title} loading="lazy" />
                <i>
                  <Play size="1.375rem" fill="currentColor" strokeWidth={0} />
                </i>
              </span>
              <h3>{story.title}</h3>
              <p>{isQuoted ? `“${story.quote}”` : story.description}</p>
              {cta && <span className="b-more">{cta}</span>}
            </To>
          </li>
        ))}
    </ul>
  )
}

/** A quiet line of small print, such as where to turn in a crisis. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="b-wrap b-note" data-nosnippet="">
      {children}
    </p>
  )
}
