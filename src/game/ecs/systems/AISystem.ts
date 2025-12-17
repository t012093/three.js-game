import * as THREE from 'three';
import { World } from '../World';
import { TransformComponent, VelocityComponent, AIPathPatrol, AIChase } from '../components';

export class AISystem {
    constructor() { }

    update(world: World, delta: number) {
        // 1. Patrol Logic
        const patrols = world.getEntitiesWith('AIPathPatrol');
        const players = world.getEntitiesWith('PlayerTag');
        const playerId = players.length > 0 ? players[0] : -1;

        let playerPos: THREE.Vector3 | null = null;
        if (playerId !== -1) {
            const temp = world.getComponent<TransformComponent>(playerId, 'TransformComponent');
            if (temp) playerPos = temp.position;
        }

        for (const id of patrols) {
            const patrol = world.getComponent<AIPathPatrol>(id, 'AIPathPatrol');
            const transform = world.getComponent<TransformComponent>(id, 'TransformComponent');
            // const velocity = world.getComponent<VelocityComponent>(id, 'VelocityComponent'); // Unused for now
            // Actually patrol updates transform directly or via velocity. 
            // Better to use velocity so Collision/Movement system works?
            // Existing MovementSystem applies Velocity -> Position.
            // If we manipulate Transform directly here, we override physics slightly, but acceptable.
            // Let's use direct Transform set for Patrol (circular strict path) or Velocity?
            // Sample said "Patrol: Circle around".
            // Direct transform is easier for perfect circle.

            if (patrol && transform) {
                // Update Patrol State
                patrol.angle += (patrol.speed / patrol.radius) * delta;

                const newX = patrol.center.x + Math.cos(patrol.angle) * patrol.radius;
                const newZ = patrol.center.z + Math.sin(patrol.angle) * patrol.radius;

                transform.position.set(newX, transform.position.y, newZ);
                // Rotation: Look at tangent?
                // Tangent is (-sin, cos)
                const targetRot = -patrol.angle; // + offset?
                transform.rotation.y = targetRot;

                // Check Transition to Chase
                if (playerPos) {
                    const distSq = transform.position.distanceToSquared(playerPos);
                    if (distSq < 25) { // 5 * 5 = 25 detection radius
                        // Switch to Chase
                        world.removeComponent(id, 'AIPathPatrol');
                        world.addComponent(id, new AIChase(playerId, 2.5)); // Faster than patrol?
                    }
                }
            }
        }

        // 2. Chase Logic
        const chasers = world.getEntitiesWith('AIChase');
        for (const id of chasers) {
            const chase = world.getComponent<AIChase>(id, 'AIChase');
            const transform = world.getComponent<TransformComponent>(id, 'TransformComponent');
            const velocity = world.getComponent<VelocityComponent>(id, 'VelocityComponent');

            if (chase && transform && velocity) {
                // Get Target Position
                const targetTransform = world.getComponent<TransformComponent>(chase.targetId, 'TransformComponent');
                if (!targetTransform) {
                    // Target lost (dead?), go back to patrol or idle
                    // For MVP maybe just stop
                    velocity.velocity.set(0, 0, 0);
                    continue;
                }

                const direction = new THREE.Vector3().subVectors(targetTransform.position, transform.position);
                direction.y = 0; // Keep on ground plane
                direction.normalize();

                velocity.velocity.copy(direction.multiplyScalar(chase.speed));

                // Rotate to face target
                if (velocity.velocity.lengthSq() > 0.01) {
                    const angle = Math.atan2(velocity.velocity.x, velocity.velocity.z);
                    transform.rotation.y = angle;
                }
            }
        }
    }
}
