import { Actor, Vector, CollisionType } from "excalibur"
import { Player } from "./Player.js"
import { Resources } from "../resources.js"

export class Obstacle extends Actor {

    resetOffset = 0
    currentBiome = ""

    constructor() {
        super({
            width: 50,
            height: 50,
            collisionType: CollisionType.Fixed
        })
    }

    onInitialize(engine) {
        this.updateSprite()

        this.on("collisionstart", (event) => {
            if (event.other.owner instanceof Player) {
                this.scene.takeDamage()
            }
        })
    }

    updateSprite() {
        if (this.scene.currentBiome === this.currentBiome) {
            return
        }

        this.currentBiome = this.scene.currentBiome

        let sprite

        if (this.currentBiome === "dark") {
            sprite = Resources.Spikes.toSprite()
            sprite.scale = new Vector(0.15, 0.15)
        } else {
            sprite = Resources.Rock.toSprite()
            sprite.scale = new Vector(0.15, 0.15)
        }

        this.graphics.use(sprite)
    }

    onPreUpdate(engine) {
        this.updateSprite()
        this.vel = new Vector(this.speed, 0)
        this.rotation = 0
        this.angularVelocity = 0
    }

    onPostUpdate(engine) {
        if (this.pos.x < -100) {
            let yPosition = 545

            if (this.scene.currentBiome === "dark") {
                yPosition = 555
            }

            let randomDistance = 100 + Math.random() * 400

            this.pos.x = 1300 + randomDistance
            this.pos.y = yPosition

            this.vel = new Vector(0, 0)
            this.speed = -250
        }
    }
}