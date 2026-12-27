import { Link } from 'react-router'
import type { GuideCopy } from './content'

export default function CompareTable({ copy }: { copy: GuideCopy['compare'] }) {
  return (
    <div className="compare" tabIndex={0} role="region" aria-label={copy.title}>
      <table>
        <thead>
          <tr>
            {copy.columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {copy.rows.map((row) => (
            <tr key={row.topic}>
              <th scope="row">{row.topic}</th>
              <td>{row.first}</td>
              <td>{row.second}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">{copy.last.topic}</th>
            <td>{copy.last.first}</td>
            <td>
              <Link to={copy.last.second.href}>{copy.last.second.label}</Link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
