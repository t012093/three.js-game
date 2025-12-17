import type { Game } from '../Game';
import type { GameState } from './GameState';
import * as THREE from 'three';
import { InputSystem } from '../ecs/systems/InputSystem';
import { MovementSystem } from '../ecs/systems/MovementSystem';
import { RenderSyncSystem } from '../ecs/systems/RenderSyncSystem';
import { SpawnSystem } from '../ecs/systems/SpawnSystem';
import { CollisionSystem } from '../ecs/systems/CollisionSystem';
import { ScoreSystem } from '../ecs/systems/ScoreSystem';
import { AISystem } from '../ecs/systems/AISystem';
import { DamageSystem } from '../ecs/systems/DamageSystem';
import { TransformComponent, VelocityComponent, InputComponent, RenderComponent, PlayerTag, ColliderComponent, HealthComponent } from '../ecs/components';

export class PlayState implements GameState {
    name = 'Play';

    private systems: any[] = [];
    private inputSystem: InputSystem | null = null;
    private floorMesh: THREE.Mesh | null = null;

    onEnter(game: Game) {
        // Reset Score
        game.score = 0;

        // Show HUD
        const hud = document.getElementById('hud');
        if (hud) hud.style.display = 'block';
        // Reset HP Bar
        const hpFill = document.getElementById('hp-fill');
        if (hpFill) hpFill.style.width = '100%';

        // Add Floor
        this.floorMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(20, 20),
            new THREE.MeshStandardMaterial({ color: 0x444444 })
        );
        this.floorMesh.rotation.x = -Math.PI / 2;
        game.context.scene.add(this.floorMesh);

        // --- Create Systems ---
        this.inputSystem = new InputSystem();
        this.systems = [
            this.inputSystem,
            new AISystem(), // AI sets velocity
            new MovementSystem(10), // Moves entities
            new SpawnSystem(game.context.scene, 9),
            new CollisionSystem(game),
            new DamageSystem(game),
            new ScoreSystem(game),
            new RenderSyncSystem()
        ];

        // --- Create Entities ---

        // Player
        const player = game.world.createEntity();
        game.world.addComponent(player, new PlayerTag());
        game.world.addComponent(player, new TransformComponent(new THREE.Vector3(0, 0.5, 0)));
        game.world.addComponent(player, new VelocityComponent());
        game.world.addComponent(player, new InputComponent());
        game.world.addComponent(player, new HealthComponent(100, 100));
        game.world.addComponent(player, new ColliderComponent(0.5, 'player'));

        // Player Mesh
        const playerMesh = new THREE.Mesh(
            new THREE.TorusGeometry(0.5, 0.2, 16, 32), // Torus for player as per design
            new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x004400 })
        );
        playerMesh.rotation.x = Math.PI / 2; // Flat
        game.context.scene.add(playerMesh);

        // Link Mesh to Entity
        game.world.addComponent(player, new RenderComponent(playerMesh));
    }

    onExit(game: Game) {
        const hud = document.getElementById('hud');
        if (hud) hud.style.display = 'none';

        if (this.inputSystem) {
            this.inputSystem.dispose();
        }

        // Cleanup Entities (Renderables)
        const renderables = game.world.getEntitiesWith('RenderComponent');
        for (const id of renderables) {
            const render = game.world.getComponent<RenderComponent>(id, 'RenderComponent');
            if (render && render.object3D) {
                game.context.scene.remove(render.object3D);
                // Dispose logic
                if (render.object3D instanceof THREE.Mesh) {
                    render.object3D.geometry.dispose();
                    if (Array.isArray(render.object3D.material)) {
                        render.object3D.material.forEach(m => m.dispose());
                    } else {
                        render.object3D.material.dispose();
                    }
                }
            }
        }

        // Remove Floor
        if (this.floorMesh) {
            game.context.scene.remove(this.floorMesh);
            this.floorMesh.geometry.dispose();
            (this.floorMesh.material as THREE.Material).dispose();
            this.floorMesh = null;
        }

        // Clear systems
        this.systems = [];
        // Note: game.world entities remain. Needs restart logic.
        // Assuming user will reload page or we fix restart logic later.
    }

    update(game: Game, delta: number) {
        for (const system of this.systems) {
            system.update(game.world, delta);
        }
    }
}
