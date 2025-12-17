import type { Game } from '../Game';
import type { GameState } from './GameState';
import { PlayState } from './PlayState';

export class TitleState implements GameState {
    name = 'Title';

    onEnter(game: Game) {
        // Show HTML Title Screen
        const titleScreen = document.getElementById('title-screen');
        if (titleScreen) titleScreen.style.display = 'flex';

        // Setup simple click to start listener
        const startBtn = document.getElementById('start-btn');
        if (startBtn) {
            startBtn.onclick = () => {
                game.changeState(new PlayState());
            };
        }
    }

    onExit(_game: Game) {
        const titleScreen = document.getElementById('title-screen');
        if (titleScreen) titleScreen.style.display = 'none';

        const startBtn = document.getElementById('start-btn');
        if (startBtn) startBtn.onclick = null;
    }

    update(game: Game, delta: number) {
        // Rotate camera or some idle animation
        game.context.scene.rotation.y += delta * 0.1;
    }
}
