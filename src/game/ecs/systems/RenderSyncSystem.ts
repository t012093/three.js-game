import { World } from '../World';
import { TransformComponent, RenderComponent } from '../components';

export class RenderSyncSystem {
    update(world: World, _delta: number) {
        const renderables = world.getEntitiesWith('RenderComponent');
        for (const id of renderables) {
            const transform = world.getComponent<TransformComponent>(id, 'TransformComponent');
            const render = world.getComponent<RenderComponent>(id, 'RenderComponent');

            if (transform && render) {
                render.object3D.position.copy(transform.position);
                render.object3D.setRotationFromEuler(transform.rotation);
                render.object3D.scale.copy(transform.scale);
            }
        }
    }
}
