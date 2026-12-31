import {
  ContactService,
  LlmsService,
  ProjectService,
} from '#lib/server/services';

import type { ServerGateways } from './gateways';

export interface ServerServices {
  readonly contact: ContactService;
  readonly llms: LlmsService;
  readonly project: ProjectService;
}

export const createServerServices = (
  gateways: ServerGateways,
  overrides: Partial<ServerServices> = {},
): ServerServices => {
  const contact = overrides.contact ?? new ContactService(gateways.mail);
  const project = overrides.project ?? new ProjectService();
  const llms = overrides.llms ?? new LlmsService(project);

  return { contact, llms, project };
};
