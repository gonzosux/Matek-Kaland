export type Kind = 'boards' | 'apples'

export function puzzle(kind: Kind, total: number, part: number, random = Math.random) {
  if (!Number.isInteger(total) || !Number.isInteger(part) || part < 0 || total < part || total > 20) {
    throw new RangeError('Érvénytelen számok')
  }
  const answer = total - part
  // Prefer distractors near the answer, even at the edges of the number range.
  const pool = Array.from({ length: 21 }, (_, i) => i)
    .filter(n => n !== answer && Math.abs(answer - n) <= 5)
  const choices = [answer]
  while (choices.length < 3) {
    choices.push(pool.splice(Math.floor(random() * pool.length), 1)[0]!)
  }
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[choices[i], choices[j]] = [choices[j]!, choices[i]!]
  }
  return { version: 1, kind, total, part, answer, choices } as const
}

export function mission(step: 0 | 1, variation = 0) {
  return step === 0
    ? puzzle('boards', 20, [12, 14, 11][variation % 3]!)
    : puzzle('apples', 14, [6, 5, 7][variation % 3]!)
}
