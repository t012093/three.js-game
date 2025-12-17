import type { Game } from '../Game';

export interface GameState {
    name: string;
    onEnter(game: Game): void;
    onExit(game: Game): void;
    update(game: Game, delta: number): void;
}
