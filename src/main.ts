import { mission } from './math'
import { progress } from './save'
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

motion.checked = matchMedia('(prefers-reduced-motion: reduce)').matches
motion.onchange = () => document.body.classList.toggle('still', motion.checked)
document.body.classList.toggle('still', motion.checked)
get('settings').onclick = () => options.showModal()
for (const modal of [task, options]) {
  modal.querySelector('button')!.onclick = () => modal.close()
  modal.setAttribute('aria-labelledby', modal.querySelector('h1')!.id)
}
function guideText(title: string, detail: string, rabbit = false) {
  guide.hidden = false
  get('speaker').textContent = rabbit ? 'Mogyoró' : 'Szivárványtündér'
  get<HTMLImageElement>('friend').src = rabbit ? './art/rabbit.webp' : './art/fairy.webp'
  const line = document.createElement('b')
  line.textContent = title
  get('words').replaceChildren(line, detail)
}

function village(celebrate = false) {
  get('warning').textContent = saved.warning
  site.hidden = saved.step === 2
  get('stars').textContent = saved.step === 2 ? '1' : '0'
  go.onclick = begin
  if (saved.step === 2) {
    scene.showBridge(celebrate && !motion.checked)
    guideText(celebrate ? 'Sikerült! Felépült a híd!' : 'Üdv újra a faluban!',
      celebrate ? 'Egy aranycsillagot kaptál. A nyíllal újra gyakorolhatsz.' : 'A híd már áll. Gyakoroljunk még egy kicsit?')
    go.ariaLabel = 'Gyakorlás'
  } else if (saved.step === 1) {
    guideText('A deszkák már megvannak!', 'Segíts Mogyorónak megszámolni az almákat!')
    go.ariaLabel = 'Folytatás'
  } else {
    guideText('Építsünk hidat a patak fölé!', 'Koppints a kalapácsra, és segíts nekem!')
    go.ariaLabel = 'Kezdés'
  }
}

function visit(target: 'house' | 'rabbit') {
  if (target === 'house') guideText('Ez a te házikód!', 'Innen indul az ösvény a patakhoz.')
  if (target === 'rabbit') guideText('Szia! Mogyoró vagyok.', 'A kosaramban almákat hoztam az építőknek.', true)
  go.ariaLabel = 'Vissza a küldetéshez'
  go.onclick = () => village()
}

const scene = new Village(() => {
  for (const id of ['house', 'rabbit'] as const) {
    get(id).hidden = false
    get(id).onclick = () => visit(id)
  }
  village()
})
start(scene)
site.onclick = begin

function begin() {
  const practice = saved.step === 2
  showTask(saved.step === 1 ? 1 : 0, practice, practice ? 1 : 0)
  task.showModal()
}

function showTask(step: 0 | 1, practice: boolean, variation: number) {
  const { kind, total, part, answer, choices } = mission(step, variation)
  const boards = kind === 'boards'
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
      if (step === 0) {
        formula.textContent = expression(answer)
        hint.textContent = 'Ügyes vagy! Minden deszka megvan!'
        nextButton('Tovább', () => showTask(1, practice, practice ? 1 : 0))
      } else {
        task.close()
        village(!practice)
        if (practice) guideText('Remekül ment!', 'Ha szeretnéd, újra gyakorolhatsz.')
      }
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
  if (saved.step !== 2) village()
})

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { scope: './' })
    .then(() => navigator.serviceWorker.ready)
    .then(() => { get('offline').textContent = 'A játék internet nélkül is elérhető ezen az eszközön.' })
    .catch(() => { get('offline').textContent = 'Most csak internetkapcsolattal tudsz játszani.' })
}
