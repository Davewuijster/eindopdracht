import { Actor, Color, Vector, Keys, CollisionType, SpriteSheet, Animation } from "excalibur"
import { Obstacle } from "./obstacle.js"
import { Resources } from "../resources.js"

export class Player extends Actor {

    jumpPower = -650
    isOnGround = false
    isDucking = false

    constructor() {
        super({
            width: 100,
            height: 120,
            color: Color.Blue,
            collisionType: CollisionType.Active
        })
    }

    onInitialize(engine) {
        let playerSheet = SpriteSheet.fromImageSource({
            image: Resources.Player,
            grid: {
                rows: 3,
                columns: 3,
                spriteWidth: 340,
                spriteHeight: 340
            }
        })

        let runAnimation = Animation.fromSpriteSheet(
            playerSheet,
            [0, 1, 2, 1],
            220
        )

        runAnimation.scale = new Vector(0.35, 0.35)

        this.graphics.use(runAnimation)

        this.pos = new Vector(200, 450)

        this.on("collisionstart", (event) => this.hitSomething(event))
        

    }

    hitSomething(event) {
        if (event.other.owner instanceof Obstacle) {
            console.log("hit obstacle")
        } else {
            this.isOnGround = true
        }
    }

    onPreUpdate(engine) {
        let xspeed = 0
        let kb = engine.input.keyboard

        this.isDucking = kb.isHeld(Keys.S) || kb.isHeld(Keys.Down)

        if (this.isDucking && this.isOnGround) {
            this.scale = new Vector(1, 0.55)
        } else {
            this.scale = new Vector(1, 1)
        }

        if (kb.isHeld(Keys.A)) {
            xspeed = -200
            this.graphics.flipHorizontal = true
        }

        if (kb.isHeld(Keys.D)) {
            xspeed = 200
            this.graphics.flipHorizontal = false
        }

        this.vel = new Vector(xspeed, this.vel.y)

        if (kb.wasPressed(Keys.Space) && this.isOnGround && !this.isDucking) {
            this.vel = new Vector(this.vel.x, this.jumpPower)
            this.isOnGround = false
        }

        this.rotation = 0
        this.angularVelocity = 0
    }
}