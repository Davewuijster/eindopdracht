import { Actor, Vector, CollisionType } from "excalibur"
import { Player } from "./Player.js"
import { Resources } from "../resources.js"

export class LifeUp extends Actor {

    speed = -250

    constructor() {
        super({
            width: 50,
            height: 50,
            collisionType: CollisionType.Passive
        })
    }

    onInitialize(engine) {

        let sprite = Resources.LifeUp.toSprite()
        sprite.scale = new Vector(0.15, 0.15)

        this.graphics.use(sprite)

        this.on("collisionstart", (event) => {
            if (event.other.owner instanceof Player) {

                this.scene.lives++
                this.scene.livesLabel.text =
                    `LIVES ${this.scene.lives}`

                this.pos = new Vector(3000, 400)
            }
        })
    }

    onPreUpdate(engine) {
        this.vel = new Vector(this.speed, 0)
    }

    onPostUpdate(engine) {
        if (this.pos.x < -100) {
            this.pos = new Vector(
                2500 + Math.random() * 2000,
                350 + Math.random() * 100
            )
        }
    }
}