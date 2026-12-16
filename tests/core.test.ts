import test from 'node:test'
import assert from 'node:assert/strict'
import { cast, villagePose } from '../src/art.ts'
import { mission, puzzle } from '../src/math.ts'
import { advance, key, progress, unavailable } from '../src/save.ts'

test('both equations have one valid choice for every allowed pair including zero', () => {
  for (const kind of ['apples', 'boards'] as const) {
    for (let total = 0; total <= 20; total++) {
      for (let part = 0; part <= total; part++) {
        for (const random of [() => 0, () => .5, () => .99999]) {
          const result = puzzle(kind, total, part, random)
          assert.deepEqual(result, puzzle(kind, total, part, random))
          assert.equal(new Set(result.choices).size, 3)
          assert.ok(result.choices.every(n => Number.isInteger(n) && n >= 0 && n <= 20))
          const valid = result.choices.filter(n => kind === 'boards' ? part + n === total : total - part === n)
          assert.deepEqual(valid, [result.answer])
        }
      }
    }
  }
})

test('invalid inputs are rejected and answer positions vary', () => {
  for (const [total, part] of [[-1, 0], [2, -1], [1, 2], [21, 0], [2.4, 1], [3, NaN]] as const) {
    assert.throws(() => puzzle('boards', total, part), RangeError)
  }
  assert.notDeepEqual(puzzle('apples', 10, 4, () => 0).choices, puzzle('apples', 10, 4, () => .9).choices)
})

test('storyboard and practice', () => {
  assert.equal(mission(0).answer, 8)
  assert.equal(mission(1).answer, 8)
  for (const step of [0, 1] as const) {
    assert.notEqual(mission(step, 1).answer, mission(step).answer)
  }
})

function memory(value: string | null = null) {
  return () => ({
    getItem(k: string) { assert.equal(k, key); return value },
    setItem(k: string, next: string) { assert.equal(k, key); value = next },
  })
}

test('saving, resuming, replay and stale tabs cannot duplicate the reward', () => {
  const storage = memory()
  const first = progress(storage)
  const second = progress(storage)
  first.complete(1)
  assert.equal(first.step, 0)
  first.complete(0)
  first.complete(0)
  const resume = progress(storage)
  assert.equal(resume.step, 1)
  resume.complete(1)
  resume.complete(1)
  second.complete(0)
  assert.equal(second.step, 2)
  assert.equal(progress(storage).step, 2)
  assert.equal(advance(2), 2)
})

test('bad data recovers, unknown future versions survive', () => {
  for (const json of ['{', 'null', '{}', '{"version":1,"step":"2"}', '{"version":1,"step":4}']) {
    const storage = memory(json)
    const game = progress(storage)
    assert.match(game.warning, /megsérült/)
    game.complete(0)
    assert.equal(progress(storage).step, 1)
    assert.equal(game.warning, '')
  }
  const future = '{"version":2,"step":4}'
  const storage = memory(future)
  const game = progress(storage)
  game.complete(0)
  assert.match(game.warning, /Újabb/)
  assert.equal(storage().getItem(key), future)
})

test('blocked storage and quota failures still allow play', () => {
  const fail = (): never => { throw new Error('denied') }
  for (const access of [fail, () => ({ getItem: () => null, setItem: fail })]) {
    const game = progress(access)
    game.complete(0)
    game.complete(1)
    assert.equal(game.step, 2)
    assert.equal(game.warning, unavailable)
  }
})

test('all legacy steps survive refresh and a newer version in another tab stays protected', () => {
  for (const step of [0, 1, 2]) {
    const raw = JSON.stringify({ version: 1, step })
    const storage = memory(raw)
    const game = progress(storage)
    assert.equal(game.step, step)
    assert.equal(storage().getItem(key), raw)
    storage().setItem(key, '{"version":3,"step":1}')
    game.refresh()
    game.complete(1)
    assert.match(game.warning, /Újabb/)
    assert.equal(storage().getItem(key), '{"version":3,"step":1}')
  }
})

test('temporary read failure prevents blind writes but the next save can recover', () => {
  const storage = memory()
  let denied = true
  const game = progress(() => {
    if (denied) throw Error('blocked')
    return storage()
  })
  game.complete(0)
  assert.equal(game.warning, unavailable)
  assert.equal(storage().getItem(key), null)
  denied = false
  game.complete(1)
  assert.equal(game.warning, '')
  assert.equal(progress(storage).step, 2)
})

test('A kellékek az építéshez igazodnak, a kész hídnál nincs cipelnivaló', () => {
  assert.deepEqual(Object.values(cast).map(actor => actor.name).sort(),
    ['Szivárványtündér', 'Mogyoró', 'Kislány', 'Tövis', 'Furfang'].sort())
  for (const step of [0,1,2] as const) {
    assert.equal(villagePose('hedgehog', step), step === 0 ? cast.hedgehog.carry : cast.hedgehog.image)
    assert.equal(villagePose('rabbit', step), step === 1 ? cast.rabbit.apples : cast.rabbit.image)
    assert.equal(villagePose('fairy', step), step === 2 ? cast.fairy.success : cast.fairy.image)
  }
})
