const files = import.meta.glob<string>('./assets/*.webp', { eager: true, import: 'default' })

/** `scene('moon')` → URL of `assets/moon.webp`. */
export function scene(name: string): string {
  const url = files[`./assets/${name}.webp`]
  if (!url) throw new Error(`Missing scene: ${name}`)
  return url
}
