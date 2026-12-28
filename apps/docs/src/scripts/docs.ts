/** Wires the docs pages: framework and package manager pickers, copy buttons, and the section in view. */
export function initDocs() {
  const KEY = 'opaline-docs-fw'
  const PM_KEY = 'opaline-docs-pm'
  const store = {
    get: (k: string) => {
      try {
        return localStorage.getItem(k)
      } catch {
        return null
      }
    },
    set: (k: string, v: string) => {
      try {
        localStorage.setItem(k, v)
      } catch {}
    },
  }

  /** Shows every block for one framework and hides the rest. */
  function pick(fw: string, save = true) {
    if (!document.querySelector(`[data-pick="${CSS.escape(fw)}"]`)) return
    for (const b of document.querySelectorAll('[data-pick]'))
      b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.pick === fw))
    for (const el of document.querySelectorAll<HTMLElement>('[data-fw]'))
      el.hidden = el.dataset.fw !== fw
    if (save) store.set(KEY, fw)
  }
  document.getElementById('fw-picker')?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-pick]')
    if (b) pick(b.dataset.pick!)
  })
  pick(new URLSearchParams(location.search).get('fw') ?? store.get(KEY) ?? 'react', false)

  const COMMANDS: Record<string, string> = {
    npm: 'npm i',
    pnpm: 'pnpm add',
    yarn: 'yarn add',
    bun: 'bun add',
  }
  function manager(pm: string) {
    if (!COMMANDS[pm]) return
    for (const b of document.querySelectorAll<HTMLElement>('[data-pm]'))
      b.setAttribute('aria-pressed', String(b.dataset.pm === pm))
    for (const pre of document.querySelectorAll<HTMLElement>('[data-install]'))
      pre.textContent = `${COMMANDS[pm]} ${pre.dataset.install}`
    store.set(PM_KEY, pm)
  }
  document.addEventListener('click', (e) => {
    const pm = (e.target as HTMLElement).closest<HTMLElement>('[data-pm]')
    if (pm) manager(pm.dataset.pm!)
    const copy = (e.target as HTMLElement).closest<HTMLButtonElement>('.copy')
    if (!copy) return
    const text = copy.parentElement!.querySelector('pre')!.textContent ?? ''
    navigator.clipboard.writeText(text).then(
      () => (copy.textContent = document.getElementById('say')!.textContent = 'Copied'),
      () => (copy.textContent = document.getElementById('say')!.textContent = 'Copy failed'),
    )
    setTimeout(() => (copy.textContent = 'Copy'), 1400)
  })
  manager(store.get(PM_KEY) ?? 'npm')

  // The contents list follows the section in view.
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.dn-sub')]
  const spy = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting)
          for (const l of links) l.classList.toggle('active', l.hash === '#' + e.target.id)
    },
    { rootMargin: '-20% 0px -70% 0px' },
  )
  for (const s of document.querySelectorAll('.doc-sec')) spy.observe(s)
}
