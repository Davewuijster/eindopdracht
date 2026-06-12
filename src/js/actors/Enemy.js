import {
    Actor,
    Vector,
    CollisionType,
    Animation,
    SpriteSheet,
    range
} from "excalibur"

import { Player } from "./Player.js"
import { Resources } from "../resources.js"

export class Enemy extends Actor {

   
    resetOffset = 0
    currentBiome = ""

    constructor() {
        super({
            width: 90,
            height: 45,
            collisionType: CollisionType.Passive
        })
    }

    onInitialize(engine) {
        this.updateSprite()

        this.on("collisionstart", (event) => {
            if (event.other.owner instanceof Player) {

                if (this.scene.currentBiome === "dark" && event.other.owner.isDucking) {
                    return
                }

                this.scene.takeDamage()
            }
        })
    }

    getCrowHeight() {
        return 220 + Math.random() * 120
    }

    updateSprite() {
        if (this.scene.currentBiome === this.currentBiome) {
            return
        }

        this.currentBiome = this.scene.currentBiome

        let image = Resources.Wolf
        let spriteHeight = 240
        let scale = 0.6
        let offset = new Vector(0, -20)

        if (this.currentBiome === "dark") {
            image = Resources.Crow
            spriteHeight = 512
            scale = 0.25
            offset = new Vector(0, -40)
            this.pos.y = this.getCrowHeight()
        } else {
            this.pos.y = 535
        }

        const spriteSheet = SpriteSheet.fromImageSource({
            image: image,
            grid: {
                rows: 1,
                columns: 4,
                spriteWidth: 384,
                spriteHeight: spriteHeight
            }
        })

        const animation = Animation.fromSpriteSheet(
            spriteSheet,
            range(0, 3),
            120
        )

        animation.scale = new Vector(scale, scale)
        animation.offset = offset

        this.graphics.use(animation)

        if (this.currentBiome === "dark") {
            this.graphics.flipHorizontal = true
        } else {
            this.graphics.flipHorizontal = false
        }
    }

    onPreUpdate(engine) {
        this.updateSprite()

        this.vel = new Vector(this.speed, 0)
        this.rotation = 0
        this.angularVelocity = 0
    }

    onPostUpdate(engine) {
        if (this.pos.x < -150) {
            let yPosition = 535

            if (this.scene.currentBiome === "dark") {
                yPosition = this.getCrowHeight()
            }

            let randomDistance = 800 + Math.random() * 1000

            this.pos = new Vector(
                1600 + randomDistance,
                yPosition
            )
            this.speed = -220
        }
    }
}