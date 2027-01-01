import { known } from './known.ts'

/** A presence state drawn as a badge in the bottom-right corner. */
export type Status = 'online' | 'away' | 'busy' | 'offline'
export const STATUSES: Record<Status, true> = {
  online: true,
  away: true,
  busy: true,
  offline: true,
}

const RING = 'var(--avatar-status-ring, #fff)'
const dot = (at: number, r: number, fill: string, extra = '') =>
  `<circle cx="${at}" cy="${at}" r="${r}" fill="${fill}"${extra}/>`
/**
 * The badge with its cutout, or '' for an unknown status. Each state has its own shape as well as its
 * colour: a dot, a crescent, a bar, a ring. Has no ids, so it never clashes.
 */
export const badge = (status: unknown): string => {
  const s = known(STATUSES, status)
  return s
    ? dot(83, 11, RING) +
        {
          online: dot(83, 7.5, '#2fb36b'),
          away: dot(83, 7.5, '#f0a020') + dot(79.6, 5.6, RING),
          busy:
            dot(83, 7.5, '#e0453a') +
            '<rect x="78.5" y="81.6" width="9" height="2.8" rx="1.4" fill="#fff"/>',
          offline: dot(83, 6, 'none', ' stroke="#8b8898" stroke-width="2.6"'),
        }[s]
    : ''
}

/** `Ada` with `away` reads `Ada (away)`; an unknown status leaves the label as it is. */
export function statusLabel(label: string, status: unknown): string {
  const s = known(STATUSES, status)
  return s ? `${label} (${s})` : label
}
