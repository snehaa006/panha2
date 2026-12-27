import { photo } from '@/shared/images'
import SiteLink from '@/shared/SiteLink'
import { media, recognition } from '@/shared/content'

const logos: Record<string, string> = {
  DPIIT: 'logo-dpiit',
  MSME: 'logo-msme',
  DTU: 'logo-dtu',
  'IIM Ranchi': 'logo-iim-ranchi',
}

export default function Press() {
  return (
    <section className="pr-wrap pr-press">
      <ul className="pr-recognition">
        {recognition.map((item) => (
          <li key={item.alt ?? item.text}>
            {item.small && <small>{item.small}</small>}
            {item.alt && <img src={photo(logos[item.alt])} alt={item.alt} />}
            {item.text}
          </li>
        ))}
      </ul>
      <div className="pr-media">
        <h2>{media.title}</h2>
        <ul>
          {media.items.map((item) => (
            <li key={item.name}>
              <SiteLink href={item.href}>
                <b>{item.name}</b>
                <span>{item.summary}</span>
                <em>{item.action}</em>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
