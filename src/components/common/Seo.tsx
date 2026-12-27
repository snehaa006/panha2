import { useLocation } from 'react-router'
import seoJson from '@/data/seo.json'

const seo: Record<string, { title: string; description: string }> = seoJson

/** Per-route title and description. React hoists these tags into <head>. */
export default function Seo() {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const meta = seo[path === '/classic' ? '/' : path]
  if (!meta) return null
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
    </>
  )
}
