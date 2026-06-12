import { Scene, Actor, Color, Vector, CollisionType, Label, FontUnit } from "excalibur"
import { Resources } from "../resources.js"
import { Player } from "../actors/Player.js"
import { Obstacle } from "../actors/obstacle.js"
import { Background } from "../actors/Background.js"
import { Platform } from "../actors/Platform.js"
import { Enemy } from "../actors/Enemy.js"
import { LifeUp } from "../actors/LifeUp.js"

export class LevelOne extends Scene {

    score = 0
    lives = 3
    highscore = 0

    scoreLabel
    livesLabel

    frameCounter = 0
    currentBiome = "grass"

    player

    backgrounds = []
    obstacles = []
    platforms = []
    enemies = []

    onInitialize(engine) {

        let bg1 = new Background(640, false)
        this.backgrounds.push(bg1)
        this.add(bg1)

        let bg2 = new Background(1920, true)
        this.backgrounds.push(bg2)
        this.add(bg2)

        this.player = new Player()
        this.add(this.player)

        this.lifeUp = new LifeUp()
        this.lifeUp.pos = new Vector(2500, 400)
        this.add(this.lifeUp)

        for (let i = 0; i < 2; i++) {
            let obstacle = new Obstacle()
            obstacle.pos = new Vector(800 + i * 450, 545)
            obstacle.resetOffset = i * 450
            obstacle.speed = -250
            this.obstacles.push(obstacle)
            this.add(obstacle)
        }

        for (let i = 0; i < 2; i++) {
            let platform = new Platform()
            platform.pos = new Vector(600 + i * 300, 430)
            platform.resetOffset = i * 600
            platform.speed = -250
            this.platforms.push(platform)
            this.add(platform)
        }

        for (let i = 0; i < 1; i++) {
            let enemy = new Enemy()
            enemy.pos = new Vector(700, 535)
            enemy.resetOffset = i * 700
            enemy.speed = -220
            this.enemies.push(enemy)
            this.add(enemy)
        }



        this.scoreLabel = new Label({
            text: "SCORE 0",
            pos: new Vector(40, 70),
            font: Resources.PixelFont.toFont({
                unit: FontUnit.Px,
                size: 40,
                color: Color.Black
            })
        })
        this.add(this.scoreLabel)

        this.livesLabel = new Label({
            text: "LIVES 3",
            pos: new Vector(40, 120),
            font: Resources.PixelFont.toFont({
                unit: FontUnit.Px,
                size: 25,
                color: Color.Red
            })
        })
        this.highscore = localStorage.getItem("highscore") || 0

        this.highscoreLabel = new Label({
            text: `BEST ${this.highscore}`,
            pos: new Vector(40, 160),
            font: Resources.PixelFont.toFont({
                unit: FontUnit.Px,
                size: 25,
                color: Color.Gold
            })
        })

        this.add(this.highscoreLabel)
        this.add(this.livesLabel)

        let ground = new Actor({
            width: 1280,
            height: 80,
            color: Color.Transparent,
            collisionType: CollisionType.Fixed
        })

        ground.pos = new Vector(640, 610)
        this.add(ground)
    }

    onActivate(ctx) {
        this.score = 0
        this.lives = 3
        this.frameCounter = 0
        this.currentBiome = "grass"

        this.scoreLabel.text = "SCORE 0"
        this.livesLabel.text = "LIVES 3"

        for (let bg of this.backgrounds) {
            bg.setBiome("grass")
        }

        this.player.pos = new Vector(200, 450)
        this.player.vel = new Vector(0, 0)
        this.player.isOnGround = false

        for (let i = 0; i < this.obstacles.length; i++) {
            let randomDistance = Math.random() * 500

            this.obstacles[i].pos = new Vector(800 + i * 450 + randomDistance, 545)
            this.obstacles[i].resetOffset = i * 450
            this.obstacles[i].speed = -250
        }
        for (let i = 0; i < this.platforms.length; i++) {
            let randomDistance = Math.random() * 700

            this.platforms[i].pos = new Vector(900 + i * 600 + randomDistance, 430)
            this.platforms[i].resetOffset = i * 600
            this.platforms[i].speed = -250
        }

        for (let i = 0; i < this.enemies.length; i++) {
            let randomDistance = Math.random() * 800

            this.enemies[i].pos = new Vector(1400 + i * 700 + randomDistance, 535)
            this.enemies[i].resetOffset = i * 700
            this.enemies[i].speed = -220
        }
    }

    onPreUpdate(engine) {
        this.frameCounter++
        if (this.frameCounter > 60) {
            this.score++
            this.scoreLabel.text = `SCORE ${this.score}`
            if (this.score > this.highscore) {

                this.highscore = this.score

                localStorage.setItem(
                    "highscore",
                    this.highscore
                )

                this.highscoreLabel.text =
                    `BEST ${this.highscore}`
            }
            this.frameCounter = 0

            this.updateGameSpeed()
        }


        if (this.score >= 20 && this.currentBiome === "grass") {
            this.currentBiome = "dark"

            for (let bg of this.backgrounds) {
                bg.setBiome("dark")
            }

            for (let obstacle of this.obstacles) {
                obstacle.pos.y = 555
            }
        }
        if (this.player.pos.x < -50) {
            this.engine.goToScene("gameover", {
                sceneActivationData: {
                    score: this.score
                }
            })
        }
    }

    takeDamage() {
        this.lives--
        this.livesLabel.text = `LIVES ${this.lives}`

        if (this.lives <= 0) {
            this.engine.goToScene("gameover", {
                sceneActivationData: {
                    score: this.score
                }
            })
        }

    }
    updateGameSpeed() {
        let newSpeed = -250 - this.score * 3

        for (let obstacle of this.obstacles) {
            obstacle.speed = newSpeed
        }

        for (let platform of this.platforms) {
            platform.speed = newSpeed
        }

        for (let enemy of this.enemies) {
            enemy.speed = newSpeed + 30
        }
    }
}
