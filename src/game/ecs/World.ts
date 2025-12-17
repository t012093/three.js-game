export type EntityId = number;

export interface Component {
    _type: string;
}

export class World {
    private nextEntityId = 1;
    private entities = new Set<EntityId>();
    private components = new Map<string, Map<EntityId, Component>>();

    createEntity(): EntityId {
        const id = this.nextEntityId++;
        this.entities.add(id);
        return id;
    }

    destroyEntity(id: EntityId) {
        this.entities.delete(id);
        // Remove all components for this entity
        for (const [_, componentMap] of this.components) {
            componentMap.delete(id);
        }
    }

    addComponent<T extends Component>(entityId: EntityId, component: T) {
        if (!this.components.has(component._type)) {
            this.components.set(component._type, new Map());
        }
        this.components.get(component._type)!.set(entityId, component);
    }

    getComponent<T extends Component>(entityId: EntityId, type: string): T | undefined {
        return this.components.get(type)?.get(entityId) as T | undefined;
    }

    removeComponent(entityId: EntityId, type: string) {
        this.components.get(type)?.delete(entityId);
    }

    // Query helper: Get all entities with a specific component type
    getEntitiesWith(type: string): EntityId[] {
        const componentMap = this.components.get(type);
        if (!componentMap) return [];
        return Array.from(componentMap.keys());
    }
}
