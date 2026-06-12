import { Actor, Vector } from "excalibur"
import { Resources } from "../resources.js"

export class Background extends Actor {

    speed = -100
    flipped
    currentBiome = "grass"

    constructor(x, flipped = false) {
        super({
            width: 1280,
            height: 720
        })

        this.pos = new Vector(x, 360)
        this.flipped = flipped
    }

    onInitialize(engine) {
        this.setBiome("grass")
        this.graphics.flipHorizontal = this.flipped
    }

    setBiome(biome) {
        this.currentBiome = biome

        let sprite

        if (biome === "dark") {
            sprite = Resources.DarkBackground.toSprite()
        } else {
            sprite = Resources.GrassBackground.toSprite()
        }

        sprite.width = 1280
        sprite.height = 720

        this.graphics.use(sprite)
        this.graphics.flipHorizontal = this.flipped
    }

    onPreUpdate(engine) {
        this.vel = new Vector(this.speed, 0)

        if (this.pos.x < -640) {
            this.pos.x += 2560
        }
    }
}