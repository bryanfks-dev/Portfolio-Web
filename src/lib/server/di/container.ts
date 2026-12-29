import { createServerGateways, type ServerGateways } from './gateways';
import {
  createServerInfrastructure,
  type ServerInfrastructure,
} from './infrastructure';
import { createServerServices, type ServerServices } from './services';

export interface ServerContainerOverrides {
  readonly infrastructure?: Partial<ServerInfrastructure>;
  readonly gateways?: Partial<ServerGateways>;
  readonly services?: Partial<ServerServices>;
}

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
