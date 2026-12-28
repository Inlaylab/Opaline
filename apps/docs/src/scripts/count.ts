/** One number from a public JSON API, or nothing: a slow or failing service never breaks the build. */
export async function publicCount(
  url: string,
  key: string,
  headers: Record<string, string> = {},
): Promise<number | undefined> {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(5000) })
    const value = res.ok ? (await res.json())[key] : undefined
    return typeof value === 'number' ? value : undefined
  } catch {
    return undefined
  }
}
