import { Link } from 'react-router'

/** On phones the menu is folded away, so this leads from one list to the other. */
export default function PeopleSwitch({ copy, to }: { copy: { here: string; there: string }; to: string }) {
  const here = <span aria-current="page">{copy.here}</span>
  const there = <Link to={to}>{copy.there}</Link>
  return (
    <p className="people-switch">
      {to === '/buddies' ? (
        <>
          {there}
          {here}
        </>
      ) : (
        <>
          {here}
          {there}
        </>
      )}
    </p>
  )
}
