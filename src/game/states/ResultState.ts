import type { Game } from '../Game';
import type { GameState } from './GameState';
import { TitleState } from './TitleState';

export class ResultState implements GameState {
    name = 'Result';

    onEnter(game: Game) {
        const resultScreen = document.getElementById('result-screen');
        if (resultScreen) resultScreen.style.display = 'flex';

        // High Score Logic
        if (game.score > game.highScore) {
            game.highScore = game.score;
            localStorage.setItem('orbitRunner.highScore', Math.floor(game.highScore).toString());
        }

        const resultScore = document.getElementById('result-score');
        if (resultScore) {
            resultScore.innerHTML = `Score: ${Math.floor(game.score)}<br>High Score: ${Math.floor(game.highScore)}`;
        }

        const retryBtn = document.getElementById('retry-btn');
        if (retryBtn) {
            retryBtn.onclick = () => {
                game.changeState(new TitleState());
            };
        }
    }

    onExit(_game: Game) {
        const resultScreen = document.getElementById('result-screen');
        if (resultScreen) resultScreen.style.display = 'none';
    }

    update(_game: Game, _delta: number) {
        // Idle animation
    }
}
