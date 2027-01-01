# AgentOS Plugin System

## Product decision

AgentOS will support both:
1. **Official BetterLabs plugins**, developed and maintained by BetterLabs.
2. **Community plugins**, published by external developers through a marketplace after the marketplace review process exists.

The initial release should ship with official plugins only. Community publishing is a later phase and must not be enabled before the required security and governance controls are implemented.

## Plugin manifest

A plugin should declare:
- unique ID, name, description, version, publisher, and source;
- supported AgentOS/API versions;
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
