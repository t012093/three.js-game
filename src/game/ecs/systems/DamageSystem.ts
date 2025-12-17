import type { Game } from '../../Game';
import { World } from '../World';
import { TransformComponent, ColliderComponent, HealthComponent } from '../components';
import { ResultState } from '../../states/ResultState';

export class DamageSystem {
    private game: Game;

    constructor(game: Game) {
        this.game = game;
    }

    update(world: World, delta: number) {
        const players = world.getEntitiesWith('PlayerTag');
        const enemies = world.getEntitiesWith('EnemyTag');

        for (const playerId of players) {
            const health = world.getComponent<HealthComponent>(playerId, 'HealthComponent');
            const transform = world.getComponent<TransformComponent>(playerId, 'TransformComponent');
            const collider = world.getComponent<ColliderComponent>(playerId, 'ColliderComponent');

            if (!health || !transform || !collider) continue;

            // Invulnerability Check
            if (health.invulnerableTimer > 0) {
                health.invulnerableTimer -= delta;
                // Optional: Flash visual logic could be here
            }

            // Check Collision with Enemies if not invulnerable
            if (health.invulnerableTimer <= 0) {
                for (const enemyId of enemies) {
                    const eTransform = world.getComponent<TransformComponent>(enemyId, 'TransformComponent');
                    const eCollider = world.getComponent<ColliderComponent>(enemyId, 'ColliderComponent');

                    if (!eTransform || !eCollider) continue;

                    const distSq = transform.position.distanceToSquared(eTransform.position);
                    const radii = collider.radius + eCollider.radius;

                    if (distSq < radii * radii) {
                        // Hit!
                        health.currentHp -= 10;
                        health.invulnerableTimer = 1.0; // 1 second iframe

                        // Check Death
                        if (health.currentHp <= 0) {
                            health.currentHp = 0;
                            this.game.changeState(new ResultState());
                            return; // Exit loop, game over
                        }
                    }
                }
            }

            // Sync HUD
            const hpFill = document.getElementById('hp-fill');
            if (hpFill) {
                const pct = Math.max(0, (health.currentHp / health.maxHp) * 100);
                hpFill.style.width = `${pct}%`;
            }
        }
    }
}
