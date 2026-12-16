// Native-resolution images shared by map buttons, portraits and tasks.
const pose = (id: string) => './art/characters/' + id + '.webp'
export const cast = {
  fairy: { name: 'Szivárványtündér', image: pose('fairy/point'), success: pose('fairy/clap') },
  rabbit: { name: 'Mogyoró', image: pose('rabbit/wave'), apples: pose('rabbit/apples') },
  girl: { name: 'Kislány', image: pose('girl/point') },
  hedgehog: { name: 'Tövis', image: pose('hedgehog/idle'), carry: pose('hedgehog/carry') },
  fox: { name: 'Furfang', image: pose('fox/side') },
}
export type Character = keyof typeof cast
export const scenery = ['castle', 'mill', 'cottage', 'fence', 'tree', 'flowers', 'post', 'frame', 'canopy'] as const

export function villagePose(id: Character, step: 0 | 1 | 2) {
  if (id === 'hedgehog' && step === 0) return cast.hedgehog.carry
  if (id === 'rabbit' && step === 1) return cast.rabbit.apples
  if (id === 'fairy' && step === 2) return cast.fairy.success
  return cast[id].image
}
