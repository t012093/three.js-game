import * as THREE from 'three';
import { World } from '../World';
import { TransformComponent, ColliderComponent, ScoreComponent, RenderComponent } from '../components';
import type { Game } from '../../Game';

export class CollisionSystem {
    private game: Game;

    constructor(game: Game) {
        this.game = game;
    }

    update(world: World, _delta: number) {
        // Simple N^2 detected, or just optimized logical groups
        // We know we only have 1 player usually.

        const players = world.getEntitiesWith('PlayerTag');
        const orbs = world.getEntitiesWith('OrbTag');

        // Iterate Players
        for (const playerId of players) {
            const pTransform = world.getComponent<TransformComponent>(playerId, 'TransformComponent');
            const pCollider = world.getComponent<ColliderComponent>(playerId, 'ColliderComponent');

            if (!pTransform || !pCollider) continue;

            // Iterate Orbs
            for (const orbId of orbs) {
                const oTransform = world.getComponent<TransformComponent>(orbId, 'TransformComponent');
                const oCollider = world.getComponent<ColliderComponent>(orbId, 'ColliderComponent');
                const oScore = world.getComponent<ScoreComponent>(orbId, 'ScoreComponent');

                if (!oTransform || !oCollider) continue;

                // Check Distance
                const distSq = pTransform.position.distanceToSquared(oTransform.position);
                const radii = pCollider.radius + oCollider.radius;

                if (distSq < radii * radii) {
                    // Collision!

                    // Add Score
                    if (oScore) {
                        this.game.score += oScore.value;
                    }

                    // Remove Orb Visuals
                    const oRender = world.getComponent<RenderComponent>(orbId, 'RenderComponent');
                    if (oRender && oRender.object3D) {
                        this.game.context.scene.remove(oRender.object3D);
                        // Dispose logic if needed
                        if (oRender.object3D instanceof THREE.Mesh) {
                            oRender.object3D.geometry.dispose();
                            if (Array.isArray(oRender.object3D.material)) {
                                (oRender.object3D.material as THREE.Material[]).forEach(m => m.dispose());
                            } else {
                                (oRender.object3D.material as THREE.Material).dispose();
                            }
                        }
                    }

                    // Destroy Entity
                    world.destroyEntity(orbId);
                }
            }
        }
    }
}
