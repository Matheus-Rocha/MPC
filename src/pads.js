// Listed as they appear on screen, from the top row to the bottom row.
const KEY_ROWS = ['1234', 'QWER', 'ASDF', 'ZXCV']

/** Sounds that are ready when the page opens, by pad id. */
export const INITIAL_SOUND_NAMES = {
  'pad-1': 'Bumbo',
  'pad-2': 'Caixa',
  'pad-3': 'Hi-hat',
}

/** The 16 pads in screen order. Like on an MPC, pad 1 is at the bottom left. */
export const PADS = KEY_ROWS.flatMap((row, rowIndex) =>
  [...row].map((key, column) => {
    const rowsBelow = KEY_ROWS.length - 1 - rowIndex
    const number = rowsBelow * row.length + column + 1
    return { id: `pad-${number}`, number, key }
  }),
)

// `code` is the physical key, so Caps Lock and Shift make no difference.
function getKeyCode(key) {
  return /\d/.test(key) ? `Digit${key}` : `Key${key}`
}

const PAD_ID_BY_CODE = new Map(PADS.map((pad) => [getKeyCode(pad.key), pad.id]))

/** Returns the pad a keydown event should trigger, or null if none. */
export function getPadIdFromKeyEvent(event) {
  // Holding a key makes the browser repeat the event.
  if (event.repeat) return null
  // Leave browser shortcuts such as Ctrl+R alone.
  if (event.ctrlKey || event.metaKey || event.altKey) return null
  return PAD_ID_BY_CODE.get(event.code) ?? null
}
