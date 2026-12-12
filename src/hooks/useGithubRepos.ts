import { useEffect, useState } from 'react'

export interface Repo {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  pushed_at: string
  fork: boolean
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ok'; repos: Repo[] }
const CACHE_KEY = 'kd-gh-repos'

/** Live data from the public GitHub API. Nothing is hardcoded; on failure the UI links to the profile. */
export function useGithubRepos(username: string, enabled = true, limit = 6): State {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    if (!enabled) return
    let cached: Repo[] | null = null
    try {
      cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null') as Repo[] | null
    } catch {
      /* ignore cache errors */
    }
    if (cached) {
      const repos = cached
      queueMicrotask(() => setState({ status: 'ok', repos }))
      return
    }
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json() as Promise<Repo[]>
      })
      .then((data) => {
        const repos = data.filter((r) => !r.fork).slice(0, limit)
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos))
        } catch {
          /* ignore */
        }
        setState({ status: 'ok', repos })
      })
      .catch((err: unknown) => {
        if ((err as Error).name !== 'AbortError') setState({ status: 'error' })
      })
    return () => controller.abort()
  }, [username, limit, enabled])

  return state
}
