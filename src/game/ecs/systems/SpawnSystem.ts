import * as THREE from 'three';
import { World } from '../World';
import { TransformComponent, RenderComponent, OrbTag, ColliderComponent, ScoreComponent, EnemyTag, VelocityComponent, AIPathPatrol } from '../components';

export class SpawnSystem {
    private orbTimer: number = 0;
    private orbSpawnInterval: number = 2; // Every 2 seconds

    private enemyTimer: number = 0;
    private enemySpawnInterval: number = 5; // Every 5 seconds
    private maxEnemies: number = 5;

    constructor(private scene: THREE.Scene, private boundsRadius: number = 9) { }

    update(world: World, delta: number) {
        // Spawn Orbs
        this.orbTimer -= delta;
        if (this.orbTimer <= 0) {
            this.spawnOrb(world);
            this.orbTimer = this.orbSpawnInterval;
        }

        // Spawn Enemies
        const enemies = world.getEntitiesWith('EnemyTag');
        if (enemies.length < this.maxEnemies) {
            this.enemyTimer -= delta;
            if (this.enemyTimer <= 0) {
                this.spawnEnemy(world);
                this.enemyTimer = this.enemySpawnInterval;
            }
        }
    }

    private spawnOrb(world: World) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * this.boundsRadius;
        const x = Math.cos(angle) * dist;
        const z = Math.sin(angle) * dist;

        const position = new THREE.Vector3(x, 0.5, z);

        // Visuals
        const geometry = new THREE.SphereGeometry(0.3, 16, 16);
        const material = new THREE.MeshStandardMaterial({
            color: 0xffaa00,
            emissive: 0xff4400,
            emissiveIntensity: 0.5
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.copy(position);

        this.scene.add(mesh);

        // Generic Entity
        const orb = world.createEntity();
        world.addComponent(orb, new OrbTag());
        world.addComponent(orb, new TransformComponent(position));
        world.addComponent(orb, new RenderComponent(mesh)); // Syncs Component -> Mesh
        world.addComponent(orb, new ColliderComponent(0.3, 'orb'));
        world.addComponent(orb, new ScoreComponent(100)); // 100 points
    }

    private spawnEnemy(world: World) {
        const angle = Math.random() * Math.PI * 2;
        const dist = this.boundsRadius * 0.8; // Spawn near edge
        const x = Math.cos(angle) * dist;
        const z = Math.sin(angle) * dist;
        const position = new THREE.Vector3(x, 0.5, z);

        // Visuals (Red Box)
        const geometry = new THREE.BoxGeometry(0.6, 0.6, 0.6);
        const material = new THREE.MeshStandardMaterial({
            color: 0xff0000,
            emissive: 0x440000,
            emissiveIntensity: 0.8
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.copy(position);

        this.scene.add(mesh);

        const enemy = world.createEntity();
        world.addComponent(enemy, new EnemyTag());
        world.addComponent(enemy, new TransformComponent(position));
        world.addComponent(enemy, new RenderComponent(mesh));
        world.addComponent(enemy, new ColliderComponent(0.4, 'enemy'));
        world.addComponent(enemy, new VelocityComponent());

        // Initial AI: Patrol
        // Patrol around the center (0,0,0) or local area?
        // Sample said "Patrol: Circle around". Let's circle around (0,0,0) at current radius?
        // Or circle around a specific point?
        // Let's circle around the center of arena for simplicity MVP.
        world.addComponent(enemy, new AIPathPatrol(new THREE.Vector3(0, 0, 0), dist, angle, 1.5));
    }
}
