import { version } from '../package.json'
import { monitorOffline } from './offline'
import { cast, villagePose, type Character } from './art'
import { mission } from './math'
import { key, progress } from './save'
import { start, Village } from './village'

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const saved = progress()
const task = get<HTMLDialogElement>('task')
const options = get<HTMLDialogElement>('options')
const motion = get<HTMLInputElement>('motion')
const guide = get('guide')
const site = get('site')
const go = get('go')
const hint = get('hint')
const answers = get('answers')

for (const label of document.querySelectorAll('.version')) label.textContent = 'v' + version
motion.checked = matchMedia('(prefers-reduced-motion: reduce)').matches
motion.onchange = () => document.body.classList.toggle('still', motion.checked)
document.body.classList.toggle('still', motion.checked)
get('settings').onclick = () => options.showModal()
for (const modal of [task, options]) {
  modal.querySelector('button')!.onclick = () => modal.close()
  modal.setAttribute('aria-labelledby', modal.querySelector('h1')!.id)
}
function toggleGuide(visible: boolean) {
  guide.hidden = !visible
  get('reopen').hidden = visible
  get('logo').classList.toggle('compact', !visible || saved.step === 2)
}
get('hide').onclick = () => toggleGuide(false)
get('reopen').onclick = () => toggleGuide(true)

function navigation(label: string, action: () => void) {
  go.querySelector('span')!.textContent = label
  go.classList.toggle('back', action !== begin)
  go.onclick = action
}

function guideText(title: string, detail: string, who: Character = 'fairy') {
  toggleGuide(true)
  const actor = cast[who]
  get('speaker').textContent = actor.name
  const portrait = get<HTMLImageElement>('friend')
  const src = villagePose(who, saved.step)
  if (portrait.getAttribute('src') !== src) portrait.src = src
  portrait.alt = actor.name
  const line = document.createElement('b')
  line.textContent = title
  get('words').replaceChildren(line, detail)
}

function updateWorld(celebrate = false) {
  get('warning').textContent = saved.warning
  scene.showConstruction(saved.step, celebrate && !motion.checked)
  site.hidden = saved.step === 2
  site.classList.toggle('framed', saved.step === 1)
  get('stars').textContent = saved.step === 2 ? '1' : '0'
  for (const id of visitors) {
    if (id !== 'house') {
      const img = get(id).querySelector('img')!
      const src = villagePose(id, saved.step)
      if (img.getAttribute('src') !== src) img.src = src
    }
  }
}

function village(celebrate = false) {
  updateWorld()
  if (saved.step === 2) {
    guideText(celebrate ? 'Sikerült! Felépült a híd!' : 'Üdv újra a faluban!',
      celebrate ? 'Egy aranycsillagot kaptál. Gyakoroljunk még?' : 'A híd már áll. Gyakoroljunk még egy kicsit?')
    navigation('Gyakorlás', begin)
  } else if (saved.step === 1) {
    guideText('A deszkák már megvannak!', 'Segíts Mogyorónak megszámolni az almákat!')
    navigation('Folytatás', begin)
  } else {
    guideText('Építsünk hidat a patak fölé!', 'Koppints a kalapácsra! Együtt biztosan kitaláljuk.')
    navigation('Kezdés', begin)
  }
}

const visitors = ['house', 'rabbit', 'girl', 'hedgehog', 'fox'] as const
function visit(target: typeof visitors[number]) {
  if (target === 'house') guideText('Ez a te házikód!', 'Innen indul az ösvény a patakhoz.')
  const built = saved.step === 2
  if (target === 'rabbit') guideText('Sziaaa! De jó, hogy megjöttél!',
    saved.step === 1 ? 'Almát hoztam az építőknek. Számoljunk együtt!' :
    built ? 'Juhúúú! Már a hídon is átugrálhatunk!' : 'Innen pont látni a patakot. Nézzük meg együtt!', target)
  if (target === 'girl') guideText(built ? 'Jaj, de szép lett!' : 'Nézd, ott a patak!',
    built ? 'Vajon mi lehet a hídon túl?' : 'Vajon hogy jutunk át a túlpartra?', target)
  if (target === 'hedgehog') {
    if (built) guideText('Készen is van!', 'Erre már át lehet kelni!', target)
    else if (saved.step === 1) guideText('Minden deszka megvan.', 'Lépésről lépésre menni szokott a legjobban.', target)
    else guideText('Hoztam néhány deszkát.', 'Nézzük meg, hány kell még a hídhoz!', target)
  }
  if (target === 'fox') guideText('Á, megérkezett a felfedezőtársam!',
    built ? 'Hová vezet a híd? Nézzük meg közelebbről!' : 'Látod a két ösvényt? Épp a pataknál érnek véget.', target)
  navigation('Vissza', () => village())
}

const scene = new Village(() => {
  for (const id of visitors) {
    get(id).hidden = false
    get(id).onclick = () => visit(id)
  }
  saved.refresh()
  village()
  function syncProgress() {
    const previous = saved.step
    saved.refresh()
    get('warning').textContent = saved.warning
    if (saved.step === previous) return
    if (task.open) task.close()
    else village()
  }
  window.addEventListener('storage', event => {
    if (event.key === key) syncProgress()
  })
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncProgress()
  })
})
start(scene)
site.onclick = begin

function begin() {
  const practice = saved.step === 2
  showTask(saved.step === 1 ? 1 : 0, practice, practice ? 1 : 0)
  task.returnValue = ''
  task.showModal()
}

function showTask(step: 0 | 1, practice: boolean, variation: number) {
  task.classList.remove('solved')
  const { kind, total, part, answer, choices } = mission(step, variation)
  const boards = kind === 'boards'
  get<HTMLImageElement>('helper').src = boards ? cast.hedgehog.carry : cast.rabbit.apples
  const objects = get('objects')
  const formula = get('formula')
  const title = get('title')
  title.textContent = (practice ? 'Gyakorlás' : boards ? 'A híd deszkái' : 'Mogyoró almái') + ` · ${step + 1}/2`
  get('question').textContent = boards
    ? `A hídhoz ${total} deszka kell. Már van ${part}. Hány hiányzik?`
    : `Mogyorónak ${total} almája van. Odaad ${part} almát. Hány marad?`

  objects.className = kind
  objects.replaceChildren()
  for (let i = 0; i < total; i++) {
    const item = document.createElement('i')
    item.className = i < part ? 'given' : 'count'
    objects.append(item)
  }
  const expression = (n: string | number) => boards ? `${part} + ${n} = ${total}` : `${total} − ${part} = ${n}`
  formula.textContent = expression('?')
  answers.replaceChildren()
  hint.textContent = 'Koppints a helyes számra!'
  let misses = 0
  for (const n of choices) {
    const button = document.createElement('button')
    button.textContent = String(n)
    button.onclick = () => {
      if (n !== answer) {
        misses++
        if (misses === 1) {
          hint.textContent = 'Próbáljuk meg együtt! Nézd meg a képet!'
        } else if (misses === 2) {
          objects.classList.add('help')
          hint.textContent = boards ? 'Számold meg az üres helyeket!' : 'Számold meg a piros almákat!'
        } else {
          formula.textContent = expression(answer)
          hint.textContent = boards ? `Még ${answer} deszka kell. Próbáljunk egy hasonlót!` : `${answer} alma marad. Próbáljunk egy hasonlót!`
          nextButton('Új példa', () => showTask(step, practice, variation + 1))
        }
        return
      }
      if (!practice) saved.complete(step)
      get('warning').textContent = saved.warning
      if (!practice && step === 0 && saved.step === 2) {
        task.close()
        return
      }
      if (!practice) updateWorld(step === 1)
      formula.textContent = expression(answer)
      task.classList.add('solved')
      objects.classList.remove('help')
      if (boards) {
        for (const board of objects.querySelectorAll('.count')) board.className = 'added'
      } else {
        for (const apple of objects.querySelectorAll('.given')) apple.remove()
        objects.style.setProperty('--columns', String(Math.ceil(answer / 2)))
      }
      get<HTMLImageElement>('helper').src = boards ? cast.hedgehog.image : cast.rabbit.image
      get('question').textContent = boards
        ? `Megvan mind a ${total} deszka!`
        : `Mogyorónak ${answer} almája maradt!`
      hint.textContent = boards ? `Ügyes vagy! ${answer} deszkát tettél a helyére.`
        : `Juhúúú! ${part} almát adtunk az építőknek.`
      nextButton('Tovább', () => {
        if (boards) showTask(1, practice, practice ? 1 : 0)
        else task.close(practice ? 'practice' : 'built')
      })
    }
    answers.append(button)
  }
}

function nextButton(label: string, action: () => void) {
  const button = document.createElement('button')
  button.textContent = label
  button.className = 'next green'
  button.onclick = action
  answers.replaceChildren(button)
  button.focus()
}

task.addEventListener('close', () => {
  if (task.open) return
  const keepHidden = guide.hidden && !task.returnValue
  village(task.returnValue === 'built')
  if (keepHidden) toggleGuide(false)
  if (task.returnValue === 'practice') guideText('Remekül ment!', 'Ha szeretnéd, újra gyakorolhatsz.')
})

monitorOffline(get('offline'))
