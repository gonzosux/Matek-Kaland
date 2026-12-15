import Phaser from 'phaser'

export class Village extends Phaser.Scene {
  private bridge?: Phaser.GameObjects.Image

  constructor(private onReady: () => void) {
    super('village')
  }

  preload() {
    for (const key of ['valley', 'bridge', 'rabbit']) {
      this.load.image(key, `./art/${key}.webp`)
    }
  }

  create() {
    this.add.image(0, 0, 'valley').setOrigin(0)
    this.bridge = this.add.image(724, 624, 'bridge').setDisplaySize(426, 190).setVisible(false)
    this.add.image(1054, 535, 'rabbit').setDisplaySize(190, 170)
    this.onReady()
  }

  showBridge(celebrate: boolean) {
    if (!this.bridge || this.bridge.visible) return
    this.bridge.setVisible(true)
    if (celebrate) {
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
  }
}

export function start(scene: Village) {
  new Phaser.Game({
    type: Phaser.CANVAS, width: 1448, height: 1086, parent: 'map',
    scene, input: { mouse: false, touch: false, keyboard: false }, audio: { noAudio: true }, banner: false, fps: { target: 30, forceSetTimeOut: true },
  })
}
