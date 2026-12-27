import { Actions, Opening, Page } from '@/site/blocks'

export default function NotFoundPage() {
  return (
    <Page>
      <title>404: This page could not be found.</title>
      <Opening art="door" title="404">
        <p className="b-lead">This page could not be found.</p>
        <Actions items={[{ label: 'Home', href: '/' }]} />
      </Opening>
    </Page>
  )
}
