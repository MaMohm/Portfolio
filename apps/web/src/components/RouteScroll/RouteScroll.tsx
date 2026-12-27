import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * A link opens its page at the top, or at the section named after the #. The router alone keeps
 * the old scroll position: a link in the footer opened the next page at its end.
 * Back, forward and # links inside the page are left to the browser.
 */
export function RouteScroll() {
  const { key, hash } = useLocation()
  const type = useNavigationType()
  const opened = useRef(false)

  useEffect(() => {
    const first = !opened.current
    opened.current = true
    if (type === 'POP' && !first) return

    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) {
      const show = () => section.scrollIntoView({ behavior: 'instant' })
      show()
      if (first) void document.fonts.ready.then(show) // the fonts change the height above it
    } else if (!first) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [key, hash, type])

  return null
}
