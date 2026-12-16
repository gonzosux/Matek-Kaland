// ImageMagick 6. Keep the 1877 × 838 registration identical in every state.
// Coordinates follow the two post pairs and the seams of the source planks.
import { execFileSync } from 'node:child_process'
const source = 'assets/bridge/bridge-working.png'
const posts = 'polygon 0,0 383,0 383,142 336,146 343,188 416,221 417,264 328,291 311,304 275,317 221,318 182,302 156,319 154,355 232,382 239,435 254,445 249,501 239,514 238,621 265,649 305,669 312,690 298,702 350,734 350,838 0,838'
const gap = 'path "M 984,251 Q 1290,247 1488,304 L 1574,456 Q 1320,489 996,487 Z"'
function render(output, width, mask = []) {
  execFileSync('convert', [source, ...mask,
    '-filter', 'Lanczos', '-resize', width + 'x', '-quality', '92',
    '-define', 'webp:method=6', output])
}
render('public/art/bridge.webp', 860)
render('public/art/scenery/frame.webp', 645, ['(', '+clone', '-alpha', 'extract', '-alpha','off', '-fill', 'black', '-draw', gap,
  '-fill', 'white', '-draw', 'polygon 1102,249 1130,249 1164,490 1134,490 polygon 1301,263 1330,268 1397,482 1367,482',
  '-alpha', 'off', ')', '-compose', 'CopyOpacity', '-composite'])
render('public/art/scenery/post.webp', 430, ['(', '+clone', '-alpha', 'extract',
  '(', '+clone', '-fill', 'black', '-colorize', '100', '-fill', 'white', '-draw', posts,
  '(', '+clone', '-flop', ')', '-compose', 'Lighten', '-composite', ')',
  '-compose', 'Multiply', '-composite', ')', '-compose', 'CopyOpacity', '-composite'])

// Optional occlusion overlay. Keep it outside the game until characters walk.
// The foreground rope follows the shallow curve of the front edge.
const foreground = 'path "M 0,354 L 181,354 Q 251,353 242,440 Q 940,534 1633,440 Q 1623,349 1697,354 L 1877,354 L 1877,838 L 0,838 Z"'
render('assets/bridge/foreground-preview.webp', 860, [
  '(', '+clone', '-alpha', 'extract',
  '(', '+clone', '-fill', 'black', '-colorize', '100', '-fill', 'white', '-draw', foreground, '-alpha', 'off', ')',
  '-compose', 'Multiply', '-composite', ')', '-compose', 'CopyOpacity', '-composite'])
