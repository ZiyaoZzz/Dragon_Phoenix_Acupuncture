import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// React Router keeps the previous page's scroll position on navigation, so clicking a link
// from partway down one page (e.g. "Meet our physicians" on the homepage) opened the next page
// mid-scroll. Reset to the top on every new navigation. Skipped for back/forward (POP), where the
// browser restores position, and for links with a #hash, which the target page scrolls to itself
// (HomePage's #appointment, PhysiciansPage's #dr-xiu etc.).
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  useEffect(() => {
    if (navigationType === 'POP' || hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash, navigationType])
  return null
}
