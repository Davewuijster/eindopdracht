import { Actor, Vector, CollisionType } from "excalibur"
import { Resources } from "../resources.js"

export class Platform extends Actor {


    resetOffset = 0
    currentBiome = ""

    constructor() {
        super({
            width: 300,
            height: 75,
            collisionType: CollisionType.Fixed
        })
    }

    onInitialize(engine) {
        this.updateSprite()
    }

    updateSprite() {

        if (this.scene.currentBiome === this.currentBiome) {
            return
        }

        this.currentBiome = this.scene.currentBiome

        let sprite
        if (this.currentBiome === "dark") {
            sprite = Resources.DarkPlatform.toSprite()
            sprite.scale = new Vector(0.20, 0.20)
            sprite.offset = new Vector(0, 5)
        }

        else {
            sprite = Resources.Platform.toSprite()
            sprite.scale = new Vector(0.25, 0.25)
            sprite.offset = new Vector(0, 8)
        }

        this.graphics.use(sprite)
    }

    onPreUpdate(engine) {
        this.updateSprite()
        this.vel = new Vector(this.speed, 0)
    }

    onPostUpdate(engine) {
        if (this.pos.x < -150) {

            let randomScale = 0.8 + Math.random() * 0.8

            this.scale = new Vector(randomScale, 1)

            this.pos = new Vector(1400 + this.resetOffset, 430)
            this.speed = -250
        }
    }
}