import { useEffect } from 'react'

/** Dialogs and sheets render at the end of <body>, outside the page, and pick up its look through this class. */
export function useBodyClass(name: string) {
  useEffect(() => {
    document.body.classList.add(name)
    return () => document.body.classList.remove(name)
  }, [name])
}
