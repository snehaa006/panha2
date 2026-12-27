import Figure from '@/shared/Figure'
import { stats } from '@/shared/content'

export default function Stats() {
  return (
    <dl className="pr-wrap pr-stats">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <Figure value={stat.value} />
        </div>
      ))}
    </dl>
  )
}
