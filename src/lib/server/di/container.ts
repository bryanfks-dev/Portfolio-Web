import { createServerGateways } from './gateways';
import { createServerInfrastructure } from './infrastructure';
import { createServerServices } from './services';
import type {
  ServerContainerOverrides,
  ServerGateways,
  ServerInfrastructure,
  ServerServices,
} from './types';

/**
 * Singleton server-side dependency injection container.
 */
export class ServerContainer {
  private static instance: ServerContainer | null = null;

  private constructor(
    overrides: ServerContainerOverrides = {},
    readonly infrastructure: ServerInfrastructure = createServerInfrastructure(
      overrides.infrastructure,
    ),
    readonly gateways: ServerGateways = createServerGateways(
      infrastructure,
      overrides.gateways,
    ),
    readonly services: ServerServices = createServerServices(
      gateways,
      overrides.services,
    ),
  ) {}

  static getInstance(): ServerContainer {
    if (!ServerContainer.instance) {
      ServerContainer.instance = new ServerContainer();
    }

    return ServerContainer.instance;
  }

  static create(overrides: ServerContainerOverrides = {}): ServerContainer {
    return new ServerContainer(overrides);
  }

  static resetInstance(): void {
    ServerContainer.instance = null;
  }
}
