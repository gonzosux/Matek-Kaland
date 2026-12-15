// The bridge and its single star are both derived from step 2.
export type Step = 0 | 1 | 2
export const advance = (step: Step): Step => step === 0 ? 1 : 2
export const key = 'matekaland.bridge'
export const unavailable = 'A mentés nem érhető el. Most csak ezen az oldalon marad meg a játékod.'
type StorageAccess = () => Pick<Storage, 'getItem' | 'setItem'>

export function progress(access: StorageAccess = () => localStorage) {
  let step: Step = 0
  let warning = ''
  let writable = true

  function read() {
    const raw = access().getItem(key)
    if (raw === null) return
    let data
    try {
      data = JSON.parse(raw)
    } catch {
      data = null
    }
    if (data?.version === 1 && [0, 1, 2].includes(data.step)) {
      if (data.step > step) step = data.step
    } else if (typeof data?.version === 'number' && data.version > 1) {
      writable = false
      warning = 'Újabb verzióval mentettél. A régi játékod védelmében most nem mentünk.'
    } else {
      warning = 'A mentés megsérült. Újrakezdheted, az első jó válasz után újra mentünk.'
    }
  }

  try { read() } catch { warning = unavailable }

  return {
    get step() { return step },
    get warning() { return warning },
    complete(expected: 0 | 1) {
      try { read() } catch { writable = false; warning = unavailable }
      if (step !== expected) return
      step = advance(step)
      if (!writable) return
      try {
        access().setItem(key, JSON.stringify({ version: 1, step }))
        warning = ''
      } catch {
        warning = unavailable
      }
    },
  }
}
