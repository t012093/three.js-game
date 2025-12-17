import * as THREE from 'three';
import { World } from '../World';
import { TransformComponent } from '../components';

export class CameraSystem {
    constructor(
        private camera: THREE.Camera,
        private offset: THREE.Vector3 = new THREE.Vector3(0, 20, 10)
    ) { }

    update(world: World, delta: number) {
        // Find player
        const players = world.getEntitiesWith('PlayerTag');
        if (players.length === 0) return;

        const playerTransform = world.getComponent<TransformComponent>(players[0], 'TransformComponent');
        if (!playerTransform) return;

        // Target position
        const targetPos = playerTransform.position.clone().add(this.offset);

        // Smooth lerp
        this.camera.position.lerp(targetPos, 5 * delta);
        this.camera.lookAt(playerTransform.position);
    }
}
