import type { ComponentProps } from 'react'
import { Link } from 'react-router'

const SITE = 'https://www.panhacare.com'

/** The copy uses full panhacare.com addresses; pages of this app open as client-side routes. */
export default function SiteLink({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  if (href.startsWith(SITE)) return <Link to={href.slice(SITE.length) || '/'} {...props} />
  const opensElsewhere = href.startsWith('http')
  return (
    <a href={href} {...(opensElsewhere && { target: '_blank', rel: 'noopener noreferrer' })} {...props} />
  )
}
