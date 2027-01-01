import { STYLES } from '../src/all.ts'
import { goldenSuite } from './golden.ts'

// Every style as it comes, then the options that draw in a way of their own.
for (const [name, style] of Object.entries(STYLES)) goldenSuite(style, name)
const S = STYLES
goldenSuite(S.gradient, 'gradient-soft', { finish: 'soft' })
goldenSuite(S.gradient, 'gradient-gloss', { finish: 'gloss' })
goldenSuite(S.gradient, 'gradient-gummy', { finish: 'gummy' })
goldenSuite(S.initials, 'initials-square', { shape: 'square' })
goldenSuite(S.plush, 'plush-glasses', { accessory: 'glasses' })
goldenSuite(S.plush, 'plush-flat', { material: 'flat' })
goldenSuite(S.critters, 'critters-gummy', { finish: 'gummy' })
goldenSuite(S.morph, 'morph-status', { status: 'away' })
goldenSuite(S.contour, 'contour-lakes', { terrain: 'lakes' })
goldenSuite(S.automata, 'automata-working', { state: 'working' })
goldenSuite(S.glass, 'glass-text', { text: 'Northwind Labs' })
