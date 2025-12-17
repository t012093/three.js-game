
import { World } from '../World';
import { TransformComponent, VelocityComponent, InputComponent } from '../components';

export class MovementSystem {
    constructor(private worldRadius: number = 10) { }

    update(world: World, delta: number) {
        // Handle Input -> Velocity for Player
        const inputEntities = world.getEntitiesWith('InputComponent');
        for (const id of inputEntities) {
            const input = world.getComponent<InputComponent>(id, 'InputComponent');
            const velocity = world.getComponent<VelocityComponent>(id, 'VelocityComponent');

            if (input && velocity) {
                const speed = input.isDashing ? 15 : 8;
                // Move relative to camera logic could be added here, currently absolute x/z
                velocity.velocity.set(input.moveVector.x * speed, 0, input.moveVector.y * speed);
            }
        }

        // Apply Velocity -> Transform
        const movingEntities = world.getEntitiesWith('VelocityComponent');
        for (const id of movingEntities) {
            const transform = world.getComponent<TransformComponent>(id, 'TransformComponent');
            const velocity = world.getComponent<VelocityComponent>(id, 'VelocityComponent');

            if (transform && velocity) {
                const moveStep = velocity.velocity.clone().multiplyScalar(delta);
                transform.position.add(moveStep);

                // Clamp to Arena
                if (transform.position.length() > this.worldRadius) {
                    transform.position.setLength(this.worldRadius);
                }

                // Simple rotation to face movement direction
                if (velocity.velocity.lengthSq() > 0.1) {
                    const targetRotation = Math.atan2(velocity.velocity.x, velocity.velocity.z);
                    transform.rotation.y = targetRotation;
                }
            }
        }
    }
}
