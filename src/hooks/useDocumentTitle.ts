import { useEffect } from 'react'

const appName = 'MusicHaze'

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${appName}` : appName
  }, [pageTitle])
}
