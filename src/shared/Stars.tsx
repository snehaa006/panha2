export default function Stars({ count }: { count: number }) {
  return (
    <span className="stars" role="img" aria-label={`Rated ${count} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" className={index < count ? '' : 'is-empty'} aria-hidden="true">
          <path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6l-5.2 2.9L6 11.7l-4.4-4 5.9-.7z" />
        </svg>
      ))}
    </span>
  )
}
