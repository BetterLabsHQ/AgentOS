# AgentHQ — Initial Architecture

## Product boundary

AgentHQ is a multi-tenant web workspace for people who coordinate AI-agent teams. It is not merely an agent chat interface: the primary objects are workspaces, projects, tasks, agents, runs, artifacts, approvals, and plugins.

## Logical components

- **Web application:** workspace, project/task views, agent directory, run timeline, artifact viewer, approvals, plugin catalog, and settings.
- **Control plane:** identity, workspace membership, role-based permissions, agent registry, plugin registry, subscription entitlements, policy evaluation, and audit records.
- **Intake and proposal service (RoastMe):** analyses the user's request before execution planning, asks targeted clarification questions when material information is missing, and produces an improved work proposal for developer approval.
- **Orchestrator (Jarvis):** after proposal approval, creates the execution plan, delegates tasks, tracks dependencies, manages retries, and synthesizes results.
- **Agent runtime:** executes a specific agent with a bounded task context, declared tools, model configuration, and time/resource limits.
- **Review service (RoastMe):** reviews approved plans and important outputs against requirements and evidence, returning findings with severity and suggested remediation.
- **Artifact store:** stores task inputs and outputs with workspace-scoped access controls and provenance.
- **Plugin platform:** manages tool plugins and integration plugins through a shared registry, manifest format, permission model, developer workflow, marketplace, and isolated runtime. Tool plugins expose typed capabilities to agents; integration plugins connect approved external services and may expose their APIs as agent tools.

## Primary workflow

The owner-confirmed MVP workflow is documented in [mvp-workflow.md](mvp-workflow.md). Its required order is:

1. User submits a task.
2. RoastMe analyses the request and identifies ambiguity, contradictions, missing requirements, feasibility issues, and risks.
3. RoastMe asks focused clarification questions when needed; it must not invent material requirements.
4. RoastMe creates an improved, structured work proposal.
5. The developer may edit or request changes and must explicitly approve the proposal.
6. Only after approval does Jarvis create the execution plan and dispatch specialist agents.
7. Agents publish outputs as versioned artifacts and report task status.
8. QA and RoastMe review outputs against the approved proposal and available evidence.
9. Jarvis presents the final result, evidence, status, and any further approval requests.
10. The platform records the original request, clarification, proposal versions, approval, plan, runs, decisions, tool calls, reviews, and artifact lineage.

## Agent contracts

Every agent must declare:
- stable ID, display name, version, purpose, and owner;
- accepted task types and input/output schemas;
- model/provider configuration;
- allowed tools and data scopes;
- resource and retry limits;
- whether it may call subagents;
- review requirements and human-approval requirements.

Agents do not receive ambient access to all workspace data or all installed plugins.

## Jarvis responsibilities

Jarvis is the primary coordinator and user-facing project manager. It plans, delegates, monitors, retries within policy, and synthesizes. It cannot grant itself permissions, bypass policy, approve its own high-impact actions, or silently expand task scope. Jarvis must not begin execution planning or dispatch until the developer explicitly approves RoastMe's improved proposal.

## RoastMe responsibilities

RoastMe has two connected responsibilities:
- **Upfront intake:** challenge the initial request, clarify material gaps, and create an improved proposal for developer approval before Jarvis starts.
- **Independent review:** evaluate approved plans and important outputs against the approved requirements and available evidence.

Each finding should include severity, evidence, impact, and a concrete recommendation. RoastMe must distinguish confirmed defects from uncertainty and must not invent evidence or requirements.

## Safety and governance

- Default-deny tool access; grant only task-specific capabilities.
- Human approval for the improved work proposal before execution begins.
- Human approval for publishing, sending messages, spending money, deleting data, changing access, or other consequential external actions.
- Sandboxed execution for untrusted or generated code.
- Secrets are managed by a connection/secret manager and never placed in prompts, logs, or repository files.
- Per-workspace data isolation and auditable access.
- Rate limits, budgets, timeouts, retry ceilings, and cancellation.
- Community plugins require review, version pinning, provenance, permission declarations, and revocation.

## Implementation direction

The agent runtime is expected to use a durable agent framework; Vercel eve is a candidate, not a locked implementation decision. Validate framework fit, hosting, persistence, observability, and costs before committing to the production stack.

## Not implemented yet

This document records intended architecture only. Authentication, persistence, agent execution, plugin sandboxing, billing, and production security controls remain unimplemented and require design and testing.


## Human tasks and requester notifications

The orchestrator must be able to pause a run when a dependency requires requester action. It creates a durable, workspace-scoped human task linked to the run, the approved work proposal, and the blocking dependency. The task records the required action, why it is needed, the expected response, status, and completion evidence.

The requester receives an in-app dashboard notification and an additional email alert. The dashboard task is the canonical interaction surface; email should direct the requester back to the authenticated task view. Completing the task records the response and allows Jarvis to resume the dependent work according to policy. Notification delivery must never be interpreted as approval.

Consequential external actions remain behind explicit approval gates. AgentHQ must pause before publishing, sending messages, spending money, deleting data, changing access, or other policy-defined high-impact actions. A human task/notification service therefore needs durable state, retry-safe delivery, deduplication, and an audit trail. Detailed provider and delivery choices remain open.


## Approved development toolchain

The owner approved a code-first development workflow: Figma for UI/UX design, GitHub as the authoritative source for application code, Claude as primary implementer, Copilot for regular QA, and DeepSeek for independent critical reviews. Grok Build may be used for bounded prototypes, but is not the canonical codebase. ZIP handoffs are not the normal development loop. Wix is not the primary application platform.

The hosting/preview provider remains undecided. Vercel is only a candidate and must not be treated as selected. Validate framework fit, authentication, persistence, data region, security, export/backup, current free-tier terms, and ongoing costs before selecting production infrastructure. See [development-toolchain.md](development-toolchain.md) for the detailed workflow and constraints.


## Approved MVP technology direction

The owner approved Cloudflare as the technical foundation to pursue for the first MVP. The proposed stack is React + Vite + TypeScript, Hono on Cloudflare Workers, Cloudflare Workflows for durable orchestration, D1 for relational persistence, Better Auth subject to compatibility validation, and R2 only if needed. Model access must use a provider-neutral adapter. See [technology-stack.md](technology-stack.md) for scope, €0 constraints, and validation gates.


## Model-provider credentials and BYOK direction

The owner prefers a Bring Your Own Key (BYOK) model: each AgentHQ user supplies their own model-provider API credentials and is billed directly by that provider for model usage. BetterLabs should not centrally purchase model API usage and invoice users for individual model calls as the default MVP billing model.

Security and product requirements for BYOK:
- Support provider-neutral model adapters so users can connect supported providers independently.
- Store provider credentials only in a server-side secret/connection manager, encrypted at rest; never expose keys to browser code, agent prompts, logs, analytics, or repository files.
- Scope credentials to the owning user/workspace and apply an explicit workspace policy for which members and agents may use each connection.
- Agent runs receive narrowly scoped internal authorization to invoke an approved provider connection; agents do not receive or see the raw provider API key.
- Show which provider connection will be used before execution, and expose usage estimates/usage information where the provider makes it available.
- Provide disconnect, key replacement, and revocation controls. Handle missing, invalid, revoked, or quota-exhausted credentials without silently falling back to another user's key.
- Explain clearly that provider API billing is separate from any AgentHQ subscription or service fee. A consumer chat subscription does not necessarily include API credits.
- Never promise zero model cost: BYOK moves provider billing to the user; it does not make model usage free.
- The MVP must be able to run with mock/local model adapters when no provider key is configured, so development and demonstration do not require paid API calls.

Internal agent-to-agent authorization remains separate from BYOK. AgentHQ must enforce workspace/project/task-scoped permissions server-side and issue short-lived, least-privilege run credentials. Provider API keys are not project-access tokens.

## Startup support concept (proposed; details open)

The owner also proposed a startup-support offering for especially promising ideas submitted or developed through AgentHQ. This is a product concept, not a confirmed funding commitment or an implemented program.

A practical first version could offer non-financial support:
- structured RoastMe evaluation of the idea, target users, problem, differentiation, feasibility, risks, and validation evidence;
- a tailored MVP and validation roadmap;
- pitch-deck/business-model feedback and milestone reviews;
- optional mentoring or expert feedback, subject to available partners and capacity;
- a showcase or application pathway for selected projects, with transparent selection criteria.

Any future grants, investment, cloud credits, or other financial support would require a separately funded and approved program. AgentHQ must not imply guaranteed funding or investment. Selection criteria, eligibility, support format, ownership/IP terms, and available budget remain undecided.


## Commercial model and entitlements

AgentHQ is planned as a subscription-based SaaS product serving individual users, teams, and enterprise customers. Subscription entitlements are enforced by the control plane and must be checked server-side for each workspace, user, feature, and relevant usage limit. Exact plan names, feature limits, prices, enterprise packaging, and billing provider remain open decisions.

The plugin marketplace is a second commercial surface. It should support free and premium plugins, with purchase/subscription entitlements, publisher attribution, transaction records, refunds or cancellation handling, and a transparent developer payout model. AgentHQ may retain a marketplace commission, but the percentage and payout rules have not been decided. Do not hard-code illustrative prices or commission rates as product decisions.

BYOK remains separate from platform monetization: users supply their own model-provider credentials and pay providers directly for model usage. Provider API charges must be clearly separated from AgentHQ subscriptions and plugin marketplace purchases. A platform subscription must not silently include or imply model API credits.

Enterprise support is part of the commercial direction. Enterprise workspaces will need a separate entitlement and policy layer for organizational administration, access controls, private plugins, and centrally managed integrations. The exact enterprise feature set and deployment model remain open.

## Plugin platform boundaries

- Tool plugins add agent-callable capabilities using typed input/output schemas.
- Integration plugins connect external services using managed OAuth/API connections and expose only explicitly approved operations.
- Both plugin types use the same registry, manifest validation, permissions, versioning, audit, and runtime security controls.
- Users may create custom plugins for private use. Publishing them publicly is a separate action and requires publisher checks, review, and marketplace approval.
- Plugin execution must be isolated from the main application process, with least-privilege permissions, controlled network egress, resource limits, managed secrets, version pinning, revocation, and audit logs.
- Sensitive operations such as sending, publishing, deleting, changing access, or spending require human approval under workspace policy.

All commercial and marketplace capabilities in this section are product requirements, not claims of current implementation. Billing, subscription enforcement, payouts, enterprise controls, plugin SDK, registry, installer, sandbox, and marketplace UI still require implementation and verification.
