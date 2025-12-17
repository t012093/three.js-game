import type { Game } from '../../Game';
import { World } from '../World';

export class ScoreSystem {
    private scoreDisplay: HTMLElement | null;

    private game: Game;

    constructor(game: Game) {
        this.game = game;
        this.scoreDisplay = document.getElementById('score-val');
    }

    update(_world: World, _delta: number) {
        if (this.scoreDisplay) {
            this.scoreDisplay.innerText = Math.floor(this.game.score).toString();
        }
    }
}
