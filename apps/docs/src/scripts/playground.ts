import { createAvatar, type Style } from '@inlaylab/opaline'
import { toJpeg, toPng } from '@inlaylab/opaline/raster'
import { INFO } from '../data/catalog'
import { load } from './looks'
import { randomName } from './names'
import {
  hueOf,
  inCrowd,
  optionList,
  paintHue,
  frameQueue,
  perFrame,
  readPick,
  snippets,
  swap,
  type Picks,
} from './styles'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

/**
 * The playground: a style, a name, the style's own options read from `style.options`, a status.
 * Everything lives in the address, so a link reopens the same avatar.
 */
export function initPlayground(): void {
  const seedInput = $<HTMLInputElement>('pg-seed')
  const pick = document.querySelector<HTMLElement>('.pg-pick')!
  const opts = $<HTMLFormElement>('pg-opts')
  const fields = $('pg-fields')
  const tabs = document.querySelector<HTMLElement>('.pg-code .tabs')!
  const preview = $('pg-preview')
  let id = 'gradient'
  let style: Style<any> | undefined
  let picks: Picks = {}
  let status = ''
  let fw = 'react'
  let turn = 0
  let addressTimer: ReturnType<typeof setTimeout> | undefined

  const options = () => {
    const o: Record<string, unknown> = { seed: seedInput.value, ...picks }
    if (status) o.status = status
    return o
  }
  const avatar = (extra: Record<string, unknown> = {}) =>
    createAvatar(style!, { ...options(), ...extra })

  /** True when no value of an option changes the drawing, such as `expression` with `face: false`. */
  const idle = (name: string, from: Picks) => {
    const values = style!.options?.[name] ?? []
    const draw = (v: Picks[string]) =>
      // Ids differ between two drawings; only the shapes and colours count.
      createAvatar(style!, {
        seed: seedInput.value,
        ...from,
        [name]: v,
        instance: 'x',
      }).svg.replace(/\b[a-z0-9]{8}-/g, '')
    return values.length > 1 && values.every((v: Picks[string]) => draw(v) === draw(values[0]))
  }
  const without = (from: Picks, name: string): Picks =>
    Object.fromEntries(Object.entries(from).filter(([k]) => k !== name))
  /** The picks a value of `name` is set on: the pick that would leave it without effect makes way. */
  const roomFor = (name: string): Picks => {
    if (!idle(name, picks)) return picks
    const block = Object.keys(picks).find((k) => k !== name && !idle(name, without(picks, k)))
    return block ? without(picks, block) : picks
  }

  /**
   * One chip row per option, an "auto" chip first that leaves the choice to the name. An option with a
   * fixed value when unset (`palette` is always `vivid`) says "default" instead.
   */
  const build = () => {
    fields.replaceChildren(
      ...optionList(style!).map(([name, values]) => {
        const set = document.createElement('fieldset')
        set.className = 'pg-row'
        const legend = document.createElement('legend')
        legend.textContent = name
        const chips = document.createElement('div')
        chips.className = 'chips'
        for (const v of ['', ...values.map(String)]) {
          const label = document.createElement('label')
          const input = Object.assign(document.createElement('input'), {
            type: 'radio',
            name,
            value: v,
            autocomplete: 'off',
          })
          input.checked = v === (name in picks ? String(picks[name]) : '')
          const span = document.createElement('span')
          if (v) {
            // A value is shown as the avatar it draws; its name stays for screen readers and hover.
            label.className = 'icon'
            label.title = v
            const face = document.createElement('i')
            face.dataset.chip = ''
            face.setAttribute('aria-hidden', 'true')
            const text = document.createElement('b')
            text.className = 'sr-only'
            text.textContent = v
            span.append(face, text)
          } else
            span.textContent =
              name === 'palette' || name in (style!.defaults ?? {}) ? 'default' : 'auto'
          label.append(input, span)
          chips.append(label)
        }
        set.append(legend, chips)
        return set
      }),
    )
  }

  /**
   * Each value chip draws the avatar that picking it gives (see `roomFor`). The chips draw a
   * few per frame, so typing redraws the preview at once and the chips catch up; a newer call drops
   * the stale draws.
   */
  const chipsQ = frameQueue()
  const drawChips = () => {
    chipsQ.clear()
    if (!style) return
    const rooms: Record<string, Picks> = {}
    for (const input of fields.querySelectorAll<HTMLInputElement>('label.icon input'))
      chipsQ.add(() => {
        const { name, value } = input
        const face = input.nextElementSibling!.querySelector<HTMLElement>('[data-chip]')!
        swap(
          face,
          createAvatar(style!, {
            seed: seedInput.value,
            ...(rooms[name] ??= roomFor(name)),
            [name]: readPick(style!, name, value),
            size: 40,
            instance: `c${name}${value}`,
          }).svg,
        )
      })
  }

  const paint = () => {
    if (!style) return
    swap(
      $('pg-style-face'),
      avatar({ size: 28, instance: 'cur', status: undefined, ...inCrowd(style) }).svg,
    )
    drawChips()
    for (const el of preview.querySelectorAll<HTMLElement>('[data-size]')) {
      const size = Number(el.dataset.size)
      swap(el, avatar({ size, instance: `p${size}` }).svg)
    }
    const info = INFO[id]!
    preview
      .querySelector('[role="img"]')!
      .setAttribute('aria-label', `${seedInput.value}, ${info.name}`)
    // The name tag reads like the hero's: the typed name as a handle.
    const tag = $('pg-tag')
    tag.textContent = `@${seedInput.value.toLowerCase().replace(/\s+/g, '')}`
    tag.hidden = !seedInput.value.trim()
    $('pg-name').textContent = info.name
    $('pg-blurb').textContent = info.blurb
    const code = snippets(id, status ? { ...picks, status } : picks, seedInput.value).find(
      ([f]) => f === fw,
    )![2]
    $('pg-code').textContent = code
    $('pg-copy').dataset.copy = code
    paintHue(hueOf(createAvatar(style, { seed: seedInput.value }).toJSON(), seedInput.value))
    // Only what differs from the start goes in the address, so the first link stays clean.
    const q = new URLSearchParams()
    if (seedInput.value !== seedInput.defaultValue) q.set('seed', seedInput.value)
    if (id !== 'gradient') q.set('style', id)
    for (const [k, v] of Object.entries(picks)) q.set(k, String(v))
    if (status) q.set('status', status)
    // Settled names only: Safari throws after too many address changes in a short time.
    clearTimeout(addressTimer)
    addressTimer = setTimeout(
      () => history.replaceState(null, '', q.size ? `?${q}` : location.pathname),
      300,
    )
  }

  /** Switches style. Picks the new style also reads are kept; the rest are dropped. */
  const use = async (next: string, from?: URLSearchParams) => {
    const mine = ++turn
    preview.setAttribute('aria-busy', 'true')
    const s = await load(next)
    if (mine !== turn) return
    id = next
    style = s
    const kept: Picks = {}
    for (const [k] of optionList(s)) {
      const v = from
        ? readPick(s, k, from.get(k))
        : picks[k] !== undefined
          ? readPick(s, k, String(picks[k]))
          : undefined
      if (v !== undefined) kept[k] = v
    }
    // Initials also takes free text, which no list of values can hold.
    const text = from ? from.get('text') : (picks.text as string | undefined)
    if (next === 'initials' && text) kept.text = text.slice(0, 3)
    $<HTMLInputElement>('pg-text').value = (kept.text as string | undefined) ?? ''
    $('pg-text-row').hidden = next !== 'initials'
    picks = kept
    pick.querySelector<HTMLInputElement>(`input[value="${id}"]`)!.checked = true
    $('pg-style-name').textContent = INFO[id]!.name
    build()
    paint()
    preview.setAttribute('aria-busy', 'false')
    if (from === undefined) $('say').textContent = `${INFO[id]!.name}, ${seedInput.value}`
  }

  pick.addEventListener('change', (e) => {
    // The find field sits in the list too; only a style radio picks.
    if ((e.target as HTMLInputElement).name !== 'style') return
    // Closed on the next frame, not inside the label's own click: closing mid-activation can leave
    // Chrome drawing the list as hidden the next time it opens.
    requestAnimationFrame(() => ($<HTMLDetailsElement>('pg-style').open = false))
    void use((e.target as HTMLInputElement).value)
  })
  // The bar's menus close on a click outside them and on Escape, like any dropdown. A click on a
  // popup's dim lands on its <details> itself.
  const menus = [...document.querySelectorAll<HTMLDetailsElement>('.pg-menu')]
  document.addEventListener('click', (e) => {
    for (const m of menus)
      if (m.open && (e.target === m || !m.contains(e.target as Node))) m.open = false
  })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    for (const m of menus)
      if (m.open) {
        m.open = false
        m.querySelector('summary')!.focus()
      }
  })
  // One menu open at a time.
  for (const m of menus)
    m.addEventListener('toggle', () => {
      if (m.open) for (const o of menus) if (o !== m) o.open = false
    })
  opts.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement
    if (t.id === 'pg-text') return
    if (t.name === 'status') status = t.value
    else {
      // The newest pick wins: an older one that clashes with it goes back to auto.
      const before = picks
      picks = without(t.value ? roomFor(t.name) : picks, t.name)
      if (t.value) picks[t.name] = readPick(style!, t.name, t.value)!
      for (const k of Object.keys(picks))
        if (k !== t.name && idle(k, picks) && !idle(k, before)) delete picks[k]
      for (const k of Object.keys(before))
        if (k !== t.name && !(k in picks))
          fields.querySelector<HTMLInputElement>(`input[name="${k}"][value=""]`)!.checked = true
    }
    paint()
  })
  opts.addEventListener('submit', (e) => e.preventDefault())
  $<HTMLInputElement>('pg-text').addEventListener('input', (e) => {
    const v = (e.target as HTMLInputElement).value
    if (v) picks.text = v
    else delete picks.text
    paint()
  })
  // The small faces in the style list draw the typed name too, but only while the list is open:
  // a closed list costs nothing, and opening it catches up. A newer name drops the stale draws.
  const styleMenu = $<HTMLDetailsElement>('pg-style')
  const minisQ = frameQueue()
  let minisFor = seedInput.defaultValue
  const minis = () => {
    const seed = seedInput.value
    if (!styleMenu.open || seed === minisFor) return
    minisFor = seed
    minisQ.clear()
    for (const el of pick.querySelectorAll<HTMLElement>('[data-mini]'))
      load(el.dataset.mini!).then((s) =>
        minisQ.add(() => {
          if (minisFor === seed)
            swap(
              el,
              createAvatar(s, {
                seed,
                size: 64,
                instance: `m${el.dataset.mini}`,
                shape: 'square',
              } as never).svg,
            )
        }),
      )
  }
  styleMenu.addEventListener('toggle', minis)
  // Typing redraws once per frame however fast the keys come.
  const rename = perFrame(() => {
    paint()
    minis()
  })
  seedInput.addEventListener('input', rename)

  // Type to find a style: the list keeps only the styles whose name or hint matches.
  const find = $<HTMLInputElement>('pg-find')
  const filter = () => {
    const q = find.value.trim().toLowerCase()
    for (const set of pick.querySelectorAll('fieldset')) {
      let any = false
      for (const label of set.querySelectorAll('label')) {
        const v = label.querySelector('input')!.value
        const hit = !q || `${INFO[v]!.name} ${INFO[v]!.hint} ${v}`.toLowerCase().includes(q)
        label.hidden = !hit
        any ||= hit
      }
      set.hidden = !any
      pick.querySelector<HTMLElement>(`[data-jump="${set.dataset.group}"]`)!.hidden = !any
    }
    spy()
    pick.querySelector<HTMLElement>('.pg-none')!.hidden =
      !!pick.querySelector('fieldset:not([hidden])')
  }
  find.addEventListener('input', filter)
  find.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return
    e.preventDefault()
    const first = pick.querySelector<HTMLInputElement>('label:not([hidden]) input[name="style"]')
    if (first) ((first.checked = true), first.dispatchEvent(new Event('change', { bubbles: true })))
  })
  // The rail: a click scrolls the list to that family; scrolling the list lights the family in view.
  const list = pick.querySelector<HTMLElement>('.pg-list')!
  const sets = [...pick.querySelectorAll<HTMLElement>('fieldset[data-group]')]
  const rail = pick.querySelector<HTMLElement>('.pg-rail')!
  const spy = perFrame(() => {
    const shown = sets.filter((f) => !f.hidden)
    const end = list.scrollTop + list.clientHeight >= list.scrollHeight - 4
    let at = shown[0]
    for (const f of shown) if (end || f.offsetTop <= list.scrollTop + 24) at = f
    for (const b of pick.querySelectorAll<HTMLElement>('[data-jump]')) {
      const on = b.dataset.jump === at?.dataset.group
      // On a phone the rail is a sideways row: keep the lit family in it.
      if (on && b.getAttribute('aria-current') !== 'true')
        rail.scrollTo({ left: b.offsetLeft - 14 })
      b.setAttribute('aria-current', String(on))
    }
  })
  list.addEventListener('scroll', spy, { passive: true })
  rail.addEventListener('click', (e) => {
    const g = (e.target as HTMLElement).closest<HTMLElement>('[data-jump]')?.dataset.jump
    const set = sets.find((f) => f.dataset.group === g)
    if (set)
      list.scrollTo({
        top: set.offsetTop,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
  })
  $('pg-pick-close').addEventListener('click', () => {
    styleMenu.open = false
    styleMenu.querySelector('summary')!.focus()
  })
  styleMenu.addEventListener('toggle', () => {
    if (!styleMenu.open) return
    find.value = ''
    filter()
    // Open on the current style's family, so its name is lit on the rail.
    const cur = pick.querySelector<HTMLElement>('input[name="style"]:checked')?.closest('fieldset')
    if (cur) list.scrollTop = cur.offsetTop
    spy()
    // A pointer user can type at once; on touch the keyboard would cover the list.
    if (matchMedia('(pointer: fine)').matches) find.focus()
  })
  $('pg-shuffle').addEventListener('click', () => {
    seedInput.value = randomName(seedInput.value)
    rename()
  })
  $('pg-reset').addEventListener('click', () => {
    picks = {}
    status = ''
    $<HTMLInputElement>('pg-text').value = ''
    opts.querySelector<HTMLInputElement>('input[name="status"][value=""]')!.checked = true
    build()
    paint()
  })
  $('pg-link').addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLButtonElement
    const text = b.textContent
    try {
      await navigator.clipboard.writeText(location.href)
      b.textContent = 'Link copied'
    } catch {
      b.textContent = 'Copy failed'
    }
    $('say').textContent = b.textContent
    setTimeout(() => (b.textContent = text), 1400)
  })
  tabs.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tab]')
    if (!b) return
    fw = b.dataset.tab!
    for (const x of tabs.querySelectorAll('[data-tab]'))
      x.setAttribute('aria-pressed', String(x === b))
    paint()
  })

  const save = (blob: Blob, ext: string) => {
    const url = URL.createObjectURL(blob)
    const name = `${(seedInput.value || 'avatar').replace(/[^\w-]+/g, '-').toLowerCase()}-${id}.${ext}`
    Object.assign(document.createElement('a'), { href: url, download: name }).click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-export]'))
    b.addEventListener('click', async () => {
      if (!style) return
      const kind = b.dataset.export!
      const text = b.textContent
      b.disabled = true
      try {
        const a = avatar({ size: 512 })
        if (kind === 'svg') save(new Blob([a.svg], { type: 'image/svg+xml' }), 'svg')
        else if (kind === 'png') save(await toPng(a, { size: 512 }), 'png')
        else save(await toJpeg(a, { size: 512 }), 'jpg')
      } catch {
        b.textContent = 'Failed'
        setTimeout(() => (b.textContent = text), 1400)
      } finally {
        b.disabled = false
      }
    })

  const q = new URLSearchParams(location.search)
  if (q.has('seed')) {
    seedInput.value = q.get('seed')!
    minis()
  }
  const st = q.get('status')
  if (st && opts.querySelector(`input[name="status"][value="${CSS.escape(st)}"]`)) {
    status = st
    opts.querySelector<HTMLInputElement>(
      `input[name="status"][value="${CSS.escape(st)}"]`,
    )!.checked = true
  }
  const want = q.get('style') ?? ''
  void use(Object.hasOwn(INFO, want) ? want : 'gradient', q)
}
