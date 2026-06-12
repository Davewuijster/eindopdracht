import '../css/style.css'

import { Engine, DisplayMode, SolverStrategy, vec } from "excalibur"
import { ResourceLoader } from './resources.js'
import { LevelOne } from './scenes/LevelOne.js'
import { GameOver } from './scenes/GameOver.js'

export class Game extends Engine {

    constructor() {

        super({
            width: 1280,
            height: 720,
            maxFps: 60,
            displayMode: DisplayMode.FitScreen,

            physics: {
                solver: SolverStrategy.Realistic,
                gravity: vec(0, 800)
            }
        })

        this.start(ResourceLoader).then(() => this.startGame())
    }

    startGame() {
        console.log("start de game!")

        this.add('levelone', new LevelOne())
        this.add('gameover', new GameOver())
        this.goToScene('levelone')
    }
}

new Game()
