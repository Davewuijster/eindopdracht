import { ImageSource, Loader, FontSource } from 'excalibur'

const Resources = {
    Player: new ImageSource('images/Player.webp'),
    GrassBackground: new ImageSource('images/background.avif'),
      DarkBackground: new ImageSource('images/background_2.png'),
    PixelFont: new FontSource('Fonts/PressStart2P-Regular.ttf', 'PressStart'),
    Rock: new ImageSource('images/Rock.png'),
    Wolf: new ImageSource('images/wolf.png'),
    Platform: new ImageSource('images/platform.png'),
    Spikes: new ImageSource('images/Spikes.png'),
    Crow: new ImageSource('images/Crow.png'),
    DarkPlatform: new ImageSource('images/DarkPlatform.png'),
    LifeUp: new ImageSource('images/LifeUp.png')
}

const ResourceLoader = new Loader()

for (let res of Object.values(Resources)) {
    ResourceLoader.addResource(res)
}

export { Resources, ResourceLoader }