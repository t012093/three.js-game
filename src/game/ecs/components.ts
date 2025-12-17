import * as THREE from 'three';
import type { Component } from './World';

export class TransformComponent implements Component {
    _type = 'TransformComponent';
    public position: THREE.Vector3;
    public rotation: THREE.Euler;
    public scale: THREE.Vector3;

    constructor(
        position: THREE.Vector3 = new THREE.Vector3(),
        rotation: THREE.Euler = new THREE.Euler(),
        scale: THREE.Vector3 = new THREE.Vector3(1, 1, 1)
    ) {
        this.position = position;
        this.rotation = rotation;
        this.scale = scale;
    }
}

export class VelocityComponent implements Component {
    _type = 'VelocityComponent';
    public velocity: THREE.Vector3;

    constructor(velocity: THREE.Vector3 = new THREE.Vector3()) {
        this.velocity = velocity;
    }
}

export class RenderComponent implements Component {
    _type = 'RenderComponent';
    public object3D: THREE.Object3D;

    constructor(object3D: THREE.Object3D) {
        this.object3D = object3D;
    }
}

export class PlayerTag implements Component {
    _type = 'PlayerTag';
}

export class EnemyTag implements Component {
    _type = 'EnemyTag';
}

export class OrbTag implements Component {
    _type = 'OrbTag';
}

export class ColliderComponent implements Component {
    _type = 'ColliderComponent';
    public radius: number;
    public group: string;
    public debugMesh?: THREE.Mesh;

    constructor(
        radius: number = 0.5,
        group: string = 'default',
        debugMesh?: THREE.Mesh
    ) {
        this.radius = radius;
        this.group = group;
        this.debugMesh = debugMesh;
    }
}

export class HealthComponent implements Component {
    _type = 'HealthComponent';
    public maxHp: number;
    public currentHp: number;
    public invulnerableTimer: number;

    constructor(
        maxHp: number = 100,
        currentHp: number = 100,
        invulnerableTimer: number = 0
    ) {
        this.maxHp = maxHp;
        this.currentHp = currentHp;
        this.invulnerableTimer = invulnerableTimer;
    }
}

export class ScoreComponent implements Component {
    _type = 'ScoreComponent';
    public value: number;

    constructor(value: number = 100) {
        this.value = value;
    }
}

export class InputComponent implements Component {
    _type = 'InputComponent';
    public moveVector: THREE.Vector2 = new THREE.Vector2();
    public isDashing: boolean = false;
}

export class LifetimeComponent implements Component {
    _type = 'LifetimeComponent';
    public ttl: number;

    constructor(ttl: number = 10) {
        this.ttl = ttl;
    }
}

export class AIPathPatrol implements Component {
    _type = 'AIPathPatrol';
    public center: THREE.Vector3;
    public radius: number;
    public angle: number;
    public speed: number;

    constructor(
        center: THREE.Vector3 = new THREE.Vector3(),
        radius: number = 5,
        angle: number = 0,
        speed: number = 1
    ) {
        this.center = center;
        this.radius = radius;
        this.angle = angle;
        this.speed = speed;
    }
}

export class AIChase implements Component {
    _type = 'AIChase';
    public targetId: number;
    public speed: number;

    constructor(
        targetId: number,
        speed: number = 2
    ) {
        this.targetId = targetId;
        this.speed = speed;
    }
}
