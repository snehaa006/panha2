const files = import.meta.glob<string>('./images/*.webp', { eager: true, import: 'default' })

/** Photos, logos and screenshots: `photo('buddy-siya')` → URL of `images/buddy-siya.webp`. */
export function photo(name: string): string {
  const url = files[`./images/${name}.webp`]
  if (!url) throw new Error(`Missing image: ${name}`)
  return url
}
