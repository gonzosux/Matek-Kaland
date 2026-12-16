import Phaser from 'phaser'
import { cast, scenery } from './art'
import type { Step } from './save'

export class Village extends Phaser.Scene {
  private bridge!: Phaser.GameObjects.Image
  private banks!: Phaser.GameObjects.Container
  private frame!: Phaser.GameObjects.Image

  constructor(private onReady: () => void) {
    super('village')
  }

  preload() {
    this.load.image('valley', './art/valley.webp')
    this.load.image('bridge', './art/bridge.webp')
    for (const id of scenery) this.load.image(id, './art/scenery/' + id + '.webp')
    for (const id of ['girl', 'hedgehog', 'fox', 'rabbit'] as const) {
      this.load.image(id, cast[id].image)
    }
  }

  // Every placement uses a ground anchor. Preserve the aspect of the source.
  private place(key: string, x: number, ground: number, width: number, shadow = 0) {
    if (shadow) {
      this.add.ellipse(x, ground - 5, shadow, shadow * .19, 0x432012, .22)
      this.add.ellipse(x, ground - 5, shadow * .7, shadow * .12, 0x432012, .21)
    }
    const sprite = this.add.image(x, ground, key).setOrigin(.5, 1)
    return sprite.setScale(width / sprite.width)
  }

  create() {
    this.add.image(0, 0, 'valley').setOrigin(0)
    this.place('castle', 486, 156, 129)
    this.place('mill', 1028, 217, 115)
    this.place('cottage', 282, 504, 422, 394)
    this.place('tree', 1271, 481, 393, 189)
    this.place('fence', 94, 530, 239)
    this.place('fence', 1374, 529, 236).setFlipX(true)
    this.place('flowers', 25, 621, 239)
    this.place('flowers', 1428, 683, 246).setFlipX(true)

    this.place('girl', 295, 615, 146, 111)
    this.place('hedgehog', 451, 659, 156, 121)
    this.place('rabbit', 1043, 626, 164, 119)
    this.place('fox', 1221, 586, 110, 97)

    this.banks = this.add.container(0, 0, [
      this.place('post', 561, 698, 84),
      this.place('post', 887, 698, 84).setFlipX(true),
    ])
    this.frame = this.place('frame', 724, 699, 426)
    this.bridge = this.add.image(724, 624, 'bridge').setDisplaySize(426, 190).setVisible(false)
    this.place('flowers', 90, 1066, 522)
    this.place('flowers', 1388, 1068, 573).setFlipX(true)
    this.place('flowers', 477, 1138, 310)
    this.place('canopy', 92, 175, 754)
    this.place('canopy', 1381, 150, 677).setFlipX(true)
    // Buttons live in the DOM. Keep the last frame until the scene changes.
    this.game.events.on(Phaser.Core.Events.POST_RENDER, () => {
      if (!this.tweens.getTweens().length) this.game.loop.sleep()
    })
    const redraw = () => this.game.loop.wake()
    this.game.events.on(Phaser.Core.Events.RESUME, redraw)
    this.game.canvas.addEventListener('contextrestored', redraw)
    this.onReady()
  }

  showConstruction(step: Step, celebrate = false) {
    this.banks.setVisible(step === 0)
    this.frame.setVisible(step === 1)
    const justBuilt = step === 2 && !this.bridge.visible
    this.bridge.setVisible(step === 2)
    if (justBuilt && celebrate) {
      this.tweens.add({ targets: this.bridge, y: { from: 522, to: 624 }, duration: 600, ease: 'Bounce.Out' })
      for (let i = 0; i < 24; i++) {
        const angle = Math.PI * 2 * i / 24
        const spark = this.add.star(724, 624, 5, 6, 15, 0xffde30).setStrokeStyle(3, 0xfffce4)
        this.tweens.add({
          targets: spark, x: 724 + 345 * Math.cos(angle), y: 624 + 258 * Math.sin(angle),
          angle: 150, alpha: 0, delay: 230, duration: 1100, ease: 'Quad.Out',
          onComplete: () => spark.destroy(),
        })
      }
    }
    this.game.loop.wake()
  }
}

export function start(scene: Village) {
  new Phaser.Game({
    type: Phaser.CANVAS, width: 1448, height: 1086, parent: 'map',
    loader: { imageLoadType: 'HTMLImageElement' },
    scene, input: { mouse: false, touch: false, keyboard: false }, audio: { noAudio: true }, banner: false, fps: { target: 30, forceSetTimeOut: true },
  })
}
