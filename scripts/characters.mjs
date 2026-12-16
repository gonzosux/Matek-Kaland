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
  ['hedgehog', 'idle', [80, 135, 312, 413],
    [[80,349],[135,384],[155,394],[154,405],[169,408],[189,405],[191,389],[219,388],[220,405],[239,407],[257,405],[258,395],[312,352]]],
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
  'girl/boots': [[469,1001],[473,1006],[491,1010],[509,1009],[516,1005],[516,1018],[460,1018]],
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

const gaps = {
  'girl/point': [[581,782],[596,750],[582,720],[490,811],[488,829],[456,841],[427,804]],
  'fairy/point': [[990,740],[973,757],[1071,754],[1086,780],[1079,816]],
  'fairy/clap': [[1241,732],[1311,740],[1332,763]],
}

// Restrict translucency to the two wing membranes, away from skin and dress.
const wings = {
  point: [[[0,21],[70,58],[112,96],[76,111],[64,150],[0,149]]],
  clap: [[[0,29],[68,70],[106,95],[78,133],[0,179]],
         [[159,89],[205,51],[205,188],[188,184],[154,123]]],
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
    if (inside(cut[id + '/' + pose], x, y) || (id === 'girl' && inside(cut['girl/boots'], x, y))) {
      mask[i] = 1
      continue
    }
    const pale = id === 'fairy' || id === 'girl'
    paper[i] = pale ? r > 225 && g > 213 && b > 195 && r + 9 >= g && r-b < 42 && g-b < 36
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
  // Enclosed paper between locks of hair, the raised arm and the collar.
  for (const [x,y] of gaps[id + '/' + pose] ?? []) {
    const i = (y-top)*width + x-left
    if (paper[i] && !mask[i]) fill(i, 1, n => paper[n])
  }
  let figure = []
  for (let i = 0; i < size; i++) {
    if (mask[i]) continue
    const group = fill(i, 2, () => true)
    if (group.length > figure.length) figure = group
  }
  for (let i = 0; i < size; i++) pixels[4*i+3] = 0
  // Recover coverage from the paper mixed into the outer two pixels.
  // Leave the native texture and all interior highlights untouched.
  const matte = id === 'girl' || id === 'fairy' ? [255,254,250] : [255,234,201]
  const ink = i => Math.max(...matte.map((c,k) => c - pixels[i*4+k]))
  for (const i of figure) {
    const x = i%width, y = Math.floor(i/width)
    let alpha = 1
    const near = neighbors(i).filter(n => n >= 0 && n < size)
    if (near.some(n => mask[n] === 1 || neighbors(n).some(j => mask[j] === 1))) {
      const contrast = Math.max(100, ...near.filter(n => mask[n] === 2).map(ink))
      alpha = Math.min(1, Math.max(0, ink(i)/contrast))
      if (alpha < .13) alpha = 0
      if (alpha > 0 && alpha < 1) {
        matte.forEach((c,k) => {
          const value = c + (pixels[4*i+k]-c)/alpha
          pixels[4*i+k] = Math.max(0, Math.min(255, Math.round(value)))
        })
      }
    }
    if (id === 'fairy' && wings[pose].some(path => inside(path, x, y))) {
      const [r,g,b] = pixels.subarray(4*i,4*i+3)
      if (g > 175 && b > 155 && r-g < 20) {
        alpha *= 1 - .34 * Math.min(1,(g-175)/25,(b-155)/25,(20-r+g)/12,(255-r)/15)
      }
    }
    pixels[i*4+3] = Math.round(255*alpha)
  }
  const dir = 'public/art/characters/' + id
  mkdirSync(dir, { recursive: true })
  execFileSync('convert', ['-size', width+'x'+height, '-depth','8', 'rgba:-',
    '-trim', '+repage', '-bordercolor','none', '-border','3',
    '-define', 'webp:lossless=true', dir+'/'+pose+'.webp'], {input: pixels})
}
