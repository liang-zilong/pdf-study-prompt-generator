import { defaultRoute, pageData } from './siteData'

export const githubPagesRepoName = 'pdf-study-prompt-generator'
export const githubPagesBasePath = `/${githubPagesRepoName}`

export function normalizeAppPath(rawPath, validPaths = Object.keys(pageData)) {
  if (!rawPath) {
    return null
  }

  const url = new URL(rawPath, 'https://example.com')
  let pathname = url.pathname

  if (pathname.startsWith(githubPagesBasePath)) {
    pathname = pathname.slice(githubPagesBasePath.length) || '/'
  }

  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`
  }

  return validPaths.includes(pathname) ? pathname : null
}

export function consumePendingRedirect(validPaths = Object.keys(pageData)) {
  const query = new URLSearchParams(window.location.search)
  const fromQuery = query.get('p')
  const fromStorage = window.sessionStorage.getItem('redirect')
  const rawTarget = fromQuery ? decodeURIComponent(fromQuery) : fromStorage
  const target = normalizeAppPath(rawTarget, validPaths)

  if (fromQuery) {
    query.delete('p')
    const nextSearch = query.toString()
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
    window.history.replaceState(null, '', nextUrl)
  }

  if (fromStorage) {
    window.sessionStorage.removeItem('redirect')
  }

  return target
}

export function fallbackRoute() {
  return consumePendingRedirect() || defaultRoute
}
