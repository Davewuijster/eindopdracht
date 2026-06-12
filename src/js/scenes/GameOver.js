import {
    Scene,
    Label,
    Vector,
    Color,
    Keys,
    FontUnit
} from "excalibur"

import { Resources } from "../resources.js"

export class GameOver extends Scene {

    onActivate(ctx) {

        this.clear()

        let gameOverText = new Label({
            text: "GAME OVER",
            pos: new Vector(360, 180),
            font: Resources.PixelFont.toFont({
                unit: FontUnit.Px,
                size: 60,
                color: Color.Red
            })
        })

        let scoreText = new Label({
            text: `SCORE ${ctx.data.score}`,
            pos: new Vector(430, 300),
            font: Resources.PixelFont.toFont({
                unit: FontUnit.Px,
                size: 30,
                color: Color.White
            })
        })

        let restartText = new Label({
            text: "PRESS R TO RESTART",
            pos: new Vector(300, 420),
            font: Resources.PixelFont.toFont({
                unit: FontUnit.Px,
                size: 20,
                color: Color.Yellow
            })
        })

        this.add(gameOverText)
        this.add(scoreText)
        this.add(restartText)
    }

    onPreUpdate(engine) {
        let kb = engine.input.keyboard

        if (kb.wasPressed(Keys.R)) {
            this.engine.goToScene("levelone")
        }
    }
}