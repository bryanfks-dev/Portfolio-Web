---
trigger: always_on
description: Layered architecture and dependency flow rules (User Interaction -> Hooks -> Service -> Gateway).
---

# Architecture & Layer Flow

Follow a strict unidirectional layered flow for all application logic and side effects:

```
User Interaction (UI) -> Hooks -> Service -> Gateway -> Infrastructure (when external service / SDK / client is needed)
```

## Layer Responsibilities

- **User Interaction (`src/routes/**`, `src/lib/components/**`)**:
  - Handle rendering, layout, accessibility, and DOM event bindings (`onclick`, `onsubmit`, `oninput`).
  - Delegate reactive state, side effects, and workflows to hooks.
  - Never call services, gateways, `fetch`, `localStorage`, `navigator.clipboard`, or external SDKs directly from `.svelte` components.

- **Hooks (`src/lib/hooks/*.svelte.ts`, route-local `_hooks/*.svelte.ts`)**:
  - Own Svelte 5 reactive state (`$state`, `$derived`, `$effect` for external synchronization) and expose clean actions/state to components.
  - Orchestrate user flows (loading, success, error states) by calling services.
  - Never call gateways, `fetch`, or third-party SDKs directly—always go through a service.

- **Service (`src/lib/services/*.ts`, `src/lib/server/services/*.ts`)**:
  - Implement services as TypeScript `class`es with constructor-injected dependencies.
  - Export each service class as the default export (`export default class ...Service`) and re-export it by name from the barrel `index.ts`.
  - Encapsulate business logic, schema validation, data mapping, and domain orchestration.
  - Keep services framework-agnostic (no Svelte runes or `.svelte` imports).
  - Call gateways only when external I/O, HTTP requests, browser storage/APIs, databases, or third-party SDKs are required.

- **Gateway (`src/lib/gateways/*.ts`, `src/lib/server/gateways/*.ts`)**:
  - Implement gateways as TypeScript `class`es with constructor-injected infrastructure clients/configuration when needed.
  - Export each gateway class as the default export (`export default class ...Gateway`) and re-export it by name from the barrel `index.ts`.
  - Act as the domain adapter boundary to external systems (HTTP/REST/GraphQL clients, third-party SDKs, databases, `localStorage`, `navigator.clipboard`, etc.).
  - Keep gateways thin: perform the external call, normalize raw payloads/errors into typed domain structures, and avoid business logic.

- **Infrastructure (`src/lib/server/infrastructure/*.ts`)**:
  - Own low-level driver, SDK, transporter, and connection/client setup and lifecycle (e.g., Nodemailer transporter, database pool, cache client).
  - Implement infrastructure wrappers as TypeScript `class`es with constructor-injected credentials/configuration.
  - Export each infrastructure class as the default export (`export default class ...`) and re-export it by name from the barrel `index.ts`.
  - Keep infrastructure free of domain/business logic; inject infrastructure instances into gateways via DI.

## Dependency Direction

- Dependencies must flow strictly downward: `UI -> Hooks -> Service -> Gateway -> Infrastructure`.
- Never import upward (e.g., infrastructure, gateways, or services must never import hooks or UI components) and never bypass layers (e.g., UI calling a service or gateway directly).
- Omit the gateway or infrastructure layer when a service performs pure in-memory computation with no external dependencies.
