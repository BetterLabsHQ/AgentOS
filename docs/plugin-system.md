# AgentHQ Plugin System

## Product decision

AgentHQ will support both:
1. **Official BetterLabs plugins**, developed and maintained by BetterLabs.
2. **Community plugins**, published by external developers through a marketplace after the marketplace review process exists.

The initial release should ship with official plugins only. Community publishing is a later phase and must not be enabled before the required security and governance controls are implemented.

## Plugin manifest

A plugin should declare:
- unique ID, name, description, version, publisher, and source;
- supported AgentHQ/API versions;
- capabilities and typed tool interfaces;
- requested permissions and data scopes;
- network destinations and external services;
- required secrets/connections;
- resource limits and execution environment;
- data handling, retention, and privacy disclosures;
- license and support/security contact.

## Permission model

- Default deny; users/workspace admins explicitly grant scopes.
- Permissions are shown before installation and when they change.
- Agents receive only the subset of plugin capabilities assigned to their task.
- Secrets are provided through managed connections, never embedded in plugin packages.
- High-impact actions require human approval according to workspace policy.
- Plugins can be disabled, revoked, or pinned to a known version.

## Marketplace governance

Before community launch:
- publisher identity and ownership checks;
- automated dependency and vulnerability scanning;
- static analysis and malware screening where applicable;
- manual review for requested capabilities and data access;
- versioned releases, provenance, changelogs, and rollback;
- user reports, moderation, suspension, and emergency revocation;
- clear labels for official, verified, and community plugins.

A marketplace badge must not imply a guarantee of absolute safety.

## Initial official plugin candidates

Potential candidates include GitHub, Figma, research/search, calendar, email, and analytics integrations. These are candidates only; each requires an individual capability, permission, and provider-terms review.

## Not implemented

No plugin SDK, registry, installer, sandbox, review pipeline, billing, or marketplace UI exists yet. Do not execute third-party plugin code in the main application process.


## Supported plugin types

AgentHQ supports two plugin types on one shared platform:

### Tool plugins

Tool plugins add capabilities that an agent can invoke through typed, declared interfaces. Examples may include research, data transformation, file processing, code analysis, or other bounded actions. Each tool declares its input/output schema, permission requirements, resource limits, and whether a human approval gate is required.

### Integration plugins

Integration plugins connect AgentHQ to external services such as source-control, storage, productivity, communication, or analytics platforms. They use managed OAuth/API connections and expose only the approved operations and data scopes. Credentials are stored in the server-side secret manager and are never passed to plugin packages, prompts, browser code, or logs.

Both types share the same plugin manifest, registry, permission manager, versioning, isolated runtime, audit trail, and review pipeline. An integration may expose one or more typed tools to an agent, but the external connection and the agent's permission to use it remain separate authorization decisions.

## Custom plugin creation and publishing

Users may create custom plugins and keep them private to themselves or their workspace. Private installation and public marketplace publication are separate lifecycle states. A user must not accidentally publish a private plugin by saving or testing it.

The developer experience should eventually provide a plugin SDK, manifest/schema validation, local test harness, version management, documentation, release channels, usage analytics, and a submission/review workflow. Public publishing is enabled only after identity, security, moderation, and support processes are operational.

## Marketplace labels and commercial model

Do not collapse trust, origin, price, and visibility into one badge. They are independent plugin attributes:

| Dimension | Values | Meaning |
| --- | --- | --- |
| Type | Tool / Integration | What the plugin does |
| Origin | Official / Community | Who publishes and maintains it |
| Trust status | Verified / Unverified | Whether it passed the defined review process |
| Price | Free / Premium | Whether payment is required |
| Visibility | Public / Private | Whether it is listed publicly or restricted to selected users/workspaces |

A plugin can therefore be, for example, Community + Verified + Premium + Public. Official identifies publisher origin; Verified records a review status and never guarantees absolute safety. Private describes access and does not imply a particular trust level or price.

The marketplace is intended to support free and premium plugins. It should record purchases/subscriptions, publisher ownership, transaction status, cancellation/refund state, and developer payouts. AgentHQ may collect a marketplace commission, but the rate, payout schedule, tax handling, refunds policy, and payment provider remain undecided. Do not publish illustrative prices or commission percentages as confirmed terms.

## SaaS subscriptions and enterprise access

The marketplace operates alongside AgentHQ's own subscription model. Subscription entitlements control platform-level features and limits; plugin entitlements control access to individual premium plugins. These must be separate, server-side authorization checks. Enterprise customers are an intended customer segment and may require organization-level administration, centralized integration management, private plugin distribution, and policy controls; the exact package remains open.

Model-provider API usage follows the existing BYOK direction and is billed by the provider directly to the user. It is not automatically included in an AgentHQ subscription or plugin purchase.

## Required security and operational controls

- Run third-party plugin code in an isolated execution environment, never in the main application process.
- Enforce default-deny permissions and least-privilege scopes per user, workspace, agent, task, and connection.
- Validate manifests and schemas; restrict network egress to declared destinations.
- Keep secrets in managed server-side connections and rotate/revoke them independently of plugin versions.
- Apply CPU, memory, execution-time, concurrency, and rate limits.
- Pin plugin versions for production workflows; support staged updates and rollback.
- Log installation, permission changes, execution, data access, billing events, review decisions, and revocations.
- Require explicit human approval for sensitive external actions according to workspace policy.
- Provide reporting, moderation, suspension, emergency revocation, and a security contact for public plugins.

## Release sequencing

1. Define the shared manifest, typed tool contract, and permission model.
2. Implement the secure registry/runtime foundation and private custom-plugin testing.
3. Ship a small set of Official BetterLabs tool and integration plugins.
4. Add the user-facing catalog, installation, configuration, and permission-consent flows.
5. Add developer publishing and the public Community marketplace only after review and moderation controls pass security validation.
6. Add premium transactions, payouts, and enterprise distribution after billing and entitlement controls are verified.

## Implementation status

This document defines the intended product and architecture. The plugin SDK, registry, installer, isolated runtime, private custom-plugin workflow, marketplace UI, review pipeline, subscription billing, premium plugin transactions, developer payouts, and enterprise plugin controls are not yet implemented. The current MVP demo does not execute plugins.
