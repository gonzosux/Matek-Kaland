// The same files are used by Phaser and the dialogue portraits.
const pose = (id: string) => './art/characters/' + id + '.webp'
export const cast = {
  fairy: { name: 'Szivárványtündér', image: pose('fairy/point'), success: pose('fairy/clap') },
  rabbit: { name: 'Mogyoró', image: pose('rabbit/apples'), greeting: pose('rabbit/wave') },
  girl: { name: 'Kislány', image: pose('girl/point') },
  hedgehog: { name: 'Süni', image: pose('hedgehog/carry') },
  fox: { name: 'Róka', image: pose('fox/side') },
}
export type Character = keyof typeof cast
export const scenery = ['castle', 'mill', 'cottage', 'fence', 'tree', 'flowers', 'post', 'frame', 'canopy'] as const
