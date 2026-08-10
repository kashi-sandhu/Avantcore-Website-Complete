import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applySeo, resolveSeo } from './seo'

/** Keeps document head SEO in sync with the active route. */
export function Seo() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    applySeo(resolveSeo(pathname))
  }, [pathname, search])

  return null
}
