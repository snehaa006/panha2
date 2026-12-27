import { useState } from 'react'

/** Copies the address of the current page. `isCopied` stays true for two seconds afterwards. */
export function useShareLink() {
  const [isCopied, setIsCopied] = useState(false)
  const shareLink = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }
  return { isCopied, shareLink }
}
