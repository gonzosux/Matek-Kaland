// Optional asset compiler. Run at the repository root with ImageMagick 6.
// Coordinates refer to the unmodified 1448x1086 masters. Keep original RGB,
// export only the silhouette of the selected pose, without the paper or labels.
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const poses = [
  // id, pose, [left, top, right, bottom], optional hand-traced lower edge
  ['fairy', 'point', [906, 728, 1151, 1008]],
  ['fairy', 'clap', [1180, 716, 1394, 1006]],
  ['rabbit', 'apples', [39, 577, 251, 816],
    [[39,740],[106,740],[110,775],[113,785],[115,803],[125,808],[140,809],[151,807],[163,802],[164,793],[165,790],[169,783],[181,783],[182,787],[183,796],[184,800],[218,804],[235,802],[239,796],[240,782],[241,774],[251,765]]],
  ['rabbit', 'wave', [730, 559, 914, 816],
    [[730,764],[767,774],[771,789],[777,796],[778,805],[782,810],[803,812],[812,811],[826,804],[827,794],[833,787],[838,786],[839,798],[840,803],[877,807],[894,805],[896,800],[897,792],[914,763]]],
  ['girl', 'point', [414, 671, 660, 1020],
    [[414,931],[468,976],[470,1012],[480,1015],[510,1015],[513,1012],[514,985],[541,985],[542,1009],[571,1012],[600,1009],[601,996],[602,988],[660,922]]],
  ['hedgehog', 'carry', [18, 753, 299, 996],
    [[18,932],[102,967],[109,985],[114,989],[123,989],[127,985],[128,977],[137,977],[159,968],[175,971],[190,977],[204,990],[213,988],[229,974],[239,954],[299,941]]],
  ['fox', 'side', [406, 116, 621, 428],
    [[406,346],[449,395],[451,416],[458,417],[461,421],[476,422],[496,419],[502,412],[504,387],[518,397],[530,403],[542,406],[556,406],[578,400],[621,366]]],
]

// Fine contours where pale fur meets similarly coloured paper.
const keep = {
  'rabbit/apples': [[119,801],[122,792],[130,786],[140,785],[154,772],[177,771],[191,776],[206,784],[223,783],[234,789],[237,799],[230,802],[184,798],[178,779],[161,781],[162,798],[141,807],[124,805]],
  'rabbit/wave': [[780,804],[784,795],[793,789],[808,787],[819,771],[855,770],[866,787],[881,786],[892,793],[894,800],[884,805],[840,800],[841,784],[822,785],[825,802],[803,810],[786,808]],
  'fox/side': [[529,348],[543,330],[554,319],[568,309],[584,305],[583,307],[594,307],[606,310],[612,315],[602,320],[611,322],[605,323],[607,326],[601,334],[598,359],[589,372],[553,380]],
}
const cut = {
  'rabbit/apples': [[114,775],[127,775],[135,784],[128,785],[122,789],[118,795],[117,803],[110,808]],
  'rabbit/wave': [[774,777],[797,777],[800,786],[790,788],[782,794],[778,803],[772,804]],
  'girl/point': [[514,1001],[517,985],[523,982],[541,985],[541,1006],[537,1009],[517,1009]],
  'fox/side': [[442,390],[475,393],[474,402],[462,403],[456,407],[452,416],[442,419]],
}

function inside(path, x, y) {
  if (!path) return false
  let hit = false
  let [a,b] = path.at(-1)
  for (const [u,v] of path) {
    if ((v > y) !== (b > y) && x < u + (a-u)*(y-v)/(b-v)) hit = !hit
    a = u
    b = v
  }
  return hit
}

for (const [id, pose, [left, top, right, bottom], edge] of poses) {
  const width = right - left
  const height = bottom - top
  const pixels = execFileSync('convert', [
    'assets/characters/reference-sheets/' + id + '-character-sheet.png',
    '-crop', width + 'x' + height + '+' + left + '+' + top, '+repage', '-depth', '8', 'rgba:-',
  ])
  const size = width * height
  const mask = new Uint8Array(size)
  const paper = new Uint8Array(size)
  for (let i = 0; i < size; i++) {
    const x = left + i % width
    const y = top + Math.floor(i / width)
    if (edge) {
      const j = edge.findIndex(([end]) => x < end)
      const [x0, y0] = edge[j-1]
      const [x1, y1] = edge[j]
      if (y > y0 + (y1-y0)*(x-x0)/(x1-x0)) {
        mask[i] = 1
        continue
      }
    }
    const [r, g, b] = pixels.subarray(4*i, 4*i+3)
    if (inside(keep[id + '/' + pose], x, y)) continue
    if (inside(cut[id + '/' + pose], x, y)) {
      mask[i] = 1
      continue
    }
    const pale = id === 'fairy' || id === 'girl'
    paper[i] = pale ? r > 225 && g > 213 && b > 195 && r >= g && r-b < 42
                    : r > 223 && g > 186 && b > 139 && r-b < 105
  }

  // Connected paper only. Pale interiors (teeth, eyes, wings) must survive.
  const neighbors = i => [i-width, i+width, i%width ? i-1 : -1, (i+1)%width ? i+1 : -1]
  function fill(start, value, allowed) {
    const queue = [start]
    mask[start] = value
    for (const i of queue) {
      for (const n of neighbors(i)) {
        if (mask[n] === 0 && allowed(n)) {
          mask[n] = value
          queue.push(n)
        }
      }
    }
    return queue
  }
  for (let i = 0; i < size; i++) {
    if (paper[i] && !mask[i] && (i < width || i >= size-width || !(i%width) ||
        !((i+1)%width) || neighbors(i).some(n => mask[n] === 1))) fill(i, 1, n => paper[n])
  }
  if (id === 'girl') fill((778-top)*width + 573-left, 1, n => paper[n])
  let figure = []
  for (let i = 0; i < size; i++) {
    if (mask[i]) continue
    const group = fill(i, 2, () => true)
    if (group.length > figure.length) figure = group
  }
  for (let i = 0; i < size; i++) pixels[4*i+3] = 0
  for (const i of figure) pixels[4*i+3] = 255
  const dir = 'public/art/characters/' + id
  mkdirSync(dir, { recursive: true })
  execFileSync('convert', ['-size', width+'x'+height, '-depth','8', 'rgba:-',
    '-trim', '+repage', '-bordercolor','none', '-border','3',
    '-define', 'webp:lossless=true', dir+'/'+pose+'.webp'], {input: pixels})
}
