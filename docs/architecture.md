# AgentOS — Initial Architecture

## Product boundary

AgentOS is a multi-tenant web workspace for people who coordinate AI-agent teams. It is not merely an agent chat interface: the primary objects are workspaces, projects, tasks, agents, runs, artifacts, approvals, and plugins.

## Logical components

- **Web application:** workspace, project/task views, agent directory, run timeline, artifact viewer, approvals, plugin catalog, and settings.
- **Control plane:** identity, workspace membership, role-based permissions, agent registry, plugin registry, policy evaluation, and audit records.
- **Intake and proposal service (RoastMe):** analyses the user's request before execution planning, asks targeted clarification questions when material information is missing, and produces an improved work proposal for developer approval.
- **Orchestrator (Jarvis):** after proposal approval, creates the execution plan, delegates tasks, tracks dependencies, manages retries, and synthesizes results.
- **Agent runtime:** executes a specific agent with a bounded task context, declared tools, model configuration, and time/resource limits.
- **Review service (RoastMe):** reviews approved plans and important outputs against requirements and evidence, returning findings with severity and suggested remediation.
- **Artifact store:** stores task inputs and outputs with workspace-scoped access controls and provenance.
- **Integration/plugin runtime:** exposes approved capabilities through typed, permission-scoped interfaces.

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

Consequential external actions remain behind explicit approval gates. AgentOS must pause before publishing, sending messages, spending money, deleting data, changing access, or other policy-defined high-impact actions. A human task/notification service therefore needs durable state, retry-safe delivery, deduplication, and an audit trail. Detailed provider and delivery choices remain open.


## Approved development toolchain

The owner approved a code-first development workflow: Figma for UI/UX design, GitHub as the authoritative source for application code, Claude as primary implementer, Copilot for regular QA, and DeepSeek for independent critical reviews. Grok Build may be used for bounded prototypes, but is not the canonical codebase. ZIP handoffs are not the normal development loop. Wix is not the primary application platform.

The hosting/preview provider remains undecided. Vercel is only a candidate and must not be treated as selected. Validate framework fit, authentication, persistence, data region, security, export/backup, current free-tier terms, and ongoing costs before selecting production infrastructure. See [development-toolchain.md](development-toolchain.md) for the detailed workflow and constraints.


## Approved MVP technology direction

The owner approved Cloudflare as the technical foundation to pursue for the first MVP. The proposed stack is React + Vite + TypeScript, Hono on Cloudflare Workers, Cloudflare Workflows for durable orchestration, D1 for relational persistence, Better Auth subject to compatibility validation, and R2 only if needed. Model access must use a provider-neutral adapter. See [technology-stack.md](technology-stack.md) for scope, €0 constraints, and validation gates.
