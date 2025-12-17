
import { World } from '../World';
import { InputComponent } from '../components';

export class InputSystem {
    private keys = new Set<string>();

    private onKeyDown = (e: KeyboardEvent) => this.keys.add(e.code);
    private onKeyUp = (e: KeyboardEvent) => this.keys.delete(e.code);

    constructor() {
        window.addEventListener('keydown', this.onKeyDown);
        window.addEventListener('keyup', this.onKeyUp);
    }

    dispose() {
        window.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('keyup', this.onKeyUp);
    }

    update(world: World, _delta: number) {
        const entities = world.getEntitiesWith('InputComponent');
        for (const id of entities) {
            const input = world.getComponent<InputComponent>(id, 'InputComponent');
            if (input) {
                input.moveVector.set(0, 0);
                if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) input.moveVector.y -= 1;
                if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) input.moveVector.y += 1;
                if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) input.moveVector.x -= 1;
                if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) input.moveVector.x += 1;

                if (input.moveVector.length() > 0) input.moveVector.normalize();

                input.isDashing = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
            }
        }
    }
}
