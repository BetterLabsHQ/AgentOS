# AgentHQ

**A BetterLabs AI workforce platform.**

AgentHQ is a browser-based workspace for assembling, coordinating, and supervising teams of AI agents. Its core is a multi-agent runtime with explicit human control, shared project context, task handoffs, and an extensible plugin system.

## Current MVP demo

The first implementation slice is a **local, deterministic RoastMe intake and proposal demo**:

1. Submit a work order.
2. Review RoastMe's mock intake analysis and answer targeted clarification questions.
3. Review and edit the structured work proposal.
4. Save revisions and explicitly approve a proposal version.
5. See a ready-for-handoff state.

The demo does not call an LLM, execute agents, persist data remotely, authenticate users, or perform external actions. Approval only records the local demo state; it does not start Jarvis.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

Run the automated workflow tests:

```bash
npm test
npm run build
```

## Technology direction

The owner-approved direction is React + Vite + TypeScript, with Hono on Cloudflare Workers, Cloudflare Workflows, D1, and Better Auth subject to validation. This initial UI slice intentionally avoids platform-specific services and paid or metered model APIs. No paid resources or trials are authorised.

## Product principles

- Human authority over consequential actions and explicit approval before execution.
- Least-privilege permissions for agents and plugins.
- Transparent task ownership, status, evidence, and decisions.
- Provider- and model-independent agent interfaces where practical.
- Official BetterLabs plugins first; a reviewed community marketplace later.

## Project documentation

- [MVP workflow](docs/mvp-workflow.md)
- [Architecture](docs/architecture.md)
- [Development toolchain](docs/development-toolchain.md)
- [Technology stack](docs/technology-stack.md)
- [AI development team](docs/ai-development-team.md)

## Status

This is an early prototype, not a production AgentHQ runtime. Authentication, durable persistence, multi-user isolation, real model integrations, Jarvis orchestration, plugin execution, and deployment remain out of scope for this slice.


## Commercial direction (planned)

AgentHQ is intended to be a subscription-based SaaS platform for individual users, teams, and enterprise customers. It will include a plugin marketplace that supports both tool plugins (new capabilities for agents) and integration plugins (connections to external services). Users should be able to create private custom plugins and, after the required security and review controls exist, publish eligible plugins to the community marketplace. The marketplace is intended to support free and premium plugins, with clear Official, Verified, Community, and Private distinctions.

The product direction follows BYOK: users connect their own model-provider credentials and pay those providers directly for model usage. Provider API charges remain separate from AgentHQ subscriptions and plugin purchases. Subscription tiers, prices, marketplace commission, payout rules, and enterprise packaging are not yet decided. These are planned product capabilities, not implemented functionality.
