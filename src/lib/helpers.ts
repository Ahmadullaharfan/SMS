export function toAbsoluteUrl(pathname: string) {
  const baseUrl = import.meta.env.BASE_URL ?? '/'
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${normalizedBase}${normalizedPath}`
}
