import { useEffect, useState } from 'react'

/** Cycles whole phrases with a fade — never partial/broken fragments. */
export default function useTyped(words, interval = 2800) {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let fadeTimer
    const timer = setInterval(() => {
      setVisible(false)
      fadeTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length)
        setVisible(true)
      }, 350)
    }, interval)
    return () => { clearInterval(timer); clearTimeout(fadeTimer) }
  }, [words, interval])

  return { text: words[index], visible }
}
