/** Seeds for the shuffle buttons: invented names and handles, so no face belongs to anyone's brand. */
export const NAMES = [
  'Juniper Vale',
  'Otto Brisk',
  'Mira Okafor',
  'Nova Reyes',
  'Tamsin Holt',
  'Idris Moon',
  'Lumi',
  'Kaito Bell',
  'Sable Finch',
  'Rowan Quill',
  'Ines Calder',
  'Bodhi Lark',
  'Wren Alder',
  'Zuri Hale',
  'Felix Marlowe',
  'Anouk Petal',
  'Ezra Kite',
  'Saoirse Bloom',
  'Teo Arden',
  'Ama Sefa',
  'Lior Basil',
  'Nell Juniper',
  'cosmo.cat',
  'paper.moon',
  'Yuki Tanabe',
  'Ravi Solace',
  'Odette Fern',
  'Kai Morrow',
  'Leila Saffron',
  'Bram Copper',
  'Isla Thorne',
  'Mosi Lake',
  'Hugo Wren',
  'Anya Frost',
  'Dario Plum',
]

/** A random name other than the current seed, so every click changes the face. */
export const randomName = (current: string) => {
  const pool = NAMES.filter((n) => n !== current)
  return pool[Math.floor(Math.random() * pool.length)]!
}
