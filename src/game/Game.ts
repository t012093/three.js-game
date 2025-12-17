import { ThreeContext } from '../engine/ThreeContext';
import { World } from './ecs/World';
import type { GameState } from './states/GameState';
import { TitleState } from './states/TitleState.ts';

export class Game {
    public context: ThreeContext;
    public world: World;
    private currentState: GameState | null = null;
    private lastTime: number = 0;

    // Shared game data
    public score: number = 0;
    public highScore: number = 0;

    constructor() {
        this.context = new ThreeContext('app');
        this.world = new World();

        // Load highscore
        const savedScore = localStorage.getItem('orbitRunner.highScore');
        if (savedScore) {
            this.highScore = parseInt(savedScore, 10);
        }

        // Start with Title State (Deferred initialization to avoid circular dependency issues if needed, strictly speaking handled by logic)
    }

    start() {
        this.changeState(new TitleState());
        this.loop(0);
    }

    changeState(newState: GameState) {
        if (this.currentState) {
            this.currentState.onExit(this);
        }
        this.currentState = newState;
        console.log(`Switched state to: ${newState.name}`);
        this.currentState.onEnter(this);
    }

    private loop = (timestamp: number) => {
        requestAnimationFrame(this.loop);

        const delta = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        if (this.currentState) {
            this.currentState.update(this, delta);
        }

        this.context.renderer.render(this.context.scene, this.context.camera);
    }
}
