import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { joinNewsletter } from '@/lib/home-forms'
import SiteLink from '@/shared/SiteLink'
import { footer, hero, type Link } from '@/shared/content'
import { StoreLinks } from './AppPanel'

function LinkColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <nav aria-label={title}>
      <h3>{title}</h3>
      {links.map((link) => (
        <SiteLink key={link.label} href={link.href}>
          {link.label}
        </SiteLink>
      ))}
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="pr-panel pr-footer">
      <div className="pr-newsletter">
        <p>{footer.newsletter}</p>
        <form onSubmit={joinNewsletter}>
          <Label htmlFor="pr-newsletter">{footer.emailLabel}</Label>
          <div>
            <Input
              id="pr-newsletter"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={footer.emailPlaceholder}
            />
            <Button type="submit" className="pr-btn pr-btn-light">
              {footer.subscribe}
            </Button>
          </div>
          <small>{footer.privacy}</small>
        </form>
      </div>
      <div className="pr-footer-links">
        {footer.columns.map((column) => (
          <LinkColumn key={column.title} {...column} />
        ))}
        <LinkColumn {...footer.guides} />
        <div>
          <h3>{footer.appTitle}</h3>
          <StoreLinks stores={footer.stores} />
          <p>
            {footer.emailPrefix} <SiteLink href={footer.email.href}>{footer.email.label}</SiteLink>
          </p>
        </div>
      </div>
      <SiteLink className="pr-footer-brand" href="https://www.panhacare.com/">
        {hero.brand}
      </SiteLink>
      <div className="pr-footer-end">
        <p>{footer.legal}</p>
        <div>
          {footer.social.map((link) => (
            <SiteLink key={link.label} href={link.href}>
              {link.label}
            </SiteLink>
          ))}
        </div>
      </div>
    </footer>
  )
}
