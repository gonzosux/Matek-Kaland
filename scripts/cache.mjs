import { createHash } from 'node:crypto'
import { join, relative, sep } from 'node:path'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name !== 'sw.js')
  .map(entry => './' + relative('dist', join(entry.parentPath, entry.name)).split(sep).join('/'))
  .sort()

const worker = readFileSync('scripts/worker.js', 'utf8')
const hash = createHash('sha256').update(worker)
const integrity = {}
for (const file of files) {
  const contents = readFileSync('dist/' + file)
  hash.update(file).update(contents)
  integrity[file] = 'sha256-' + createHash('sha256').update(contents).digest('base64')
}
const version = hash.digest('hex').slice(0, 16)
writeFileSync('dist/sw.js',
  `const version = '${version}'\nconst integrity = ${JSON.stringify(integrity)}\n${worker}`)
