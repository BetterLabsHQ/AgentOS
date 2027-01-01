# AgentOS — Initial Architecture

## Product boundary

AgentOS is a multi-tenant web workspace for people who coordinate AI-agent teams. It is not merely an agent chat interface: the primary objects are workspaces, projects, tasks, agents, runs, artifacts, approvals, and plugins.

## Logical components

- **Web application:** workspace, project/task views, agent directory, run timeline, artifact viewer, approvals, plugin catalog, and settings.
- **Control plane:** identity, workspace membership, role-based permissions, agent registry, plugin registry, policy evaluation, and audit records.
- **Orchestrator (Jarvis):** planning, task decomposition, delegation, dependency tracking, retries, and result synthesis.
- **Agent runtime:** executes a specific agent with a bounded task context, declared tools, model configuration, and time/resource limits.
- **Review service (RoastMe):** performs independent, evidence-based reviews and returns findings with severity and suggested remediation.
- **Artifact store:** stores task inputs and outputs with workspace-scoped access controls and provenance.
- **Integration/plugin runtime:** exposes approved capabilities through typed, permission-scoped interfaces.

## Primary workflow

1. A user submits a goal and selects a workspace/project.
2. Jarvis clarifies only essential missing information, then drafts a plan with tasks, dependencies, proposed agents, and required permissions.
3. The user approves the plan when policy requires it.
4. Jarvis dispatches tasks to specialist agents with least-privilege context.
5. Agents publish outputs as versioned artifacts and report task status.
6. RoastMe reviews outputs against the task requirements and available evidence.
7. Failed checks return targeted revision tasks to the responsible agent, subject to retry limits.
8. Jarvis synthesizes the final result and requests human approval for consequential external actions.
9. The platform records the run, decisions, approvals, tool calls, and artifact lineage.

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

Jarvis is the primary coordinator and user-facing project manager. It plans, delegates, monitors, retries within policy, and synthesizes. It cannot grant itself permissions, bypass policy, approve its own high-impact actions, or silently expand task scope.

## RoastMe responsibilities

RoastMe is an independent reviewer. It checks requirement coverage, factual support, internal consistency, correctness, security and privacy implications, and operational risks. Each finding should include severity, evidence, impact, and a concrete recommendation. RoastMe must distinguish confirmed defects from uncertainty and must not invent evidence.

## Safety and governance

- Default-deny tool access; grant only task-specific capabilities.
- Human approval for publishing, sending messages, spending money, deleting data, changing access, or other consequential external actions.
- Sandboxed execution for untrusted or generated code.
- Secrets are managed by a connection/secret manager and never placed in prompts, logs, or repository files.
- Per-workspace data isolation and auditable access.
- Rate limits, budgets, timeouts, retry ceilings, and cancellation.
- Community plugins require review, version pinning, provenance, permission declarations, and revocation.

## Implementation direction

The agent runtime is expected to use a durable agent framework; Vercel eve is the current default candidate, not yet a locked implementation decision. Validate framework fit, hosting, persistence, observability, and costs before committing to the production stack.

## Not implemented yet

This document records intended architecture only. Authentication, persistence, agent execution, plugin sandboxing, billing, and production security controls remain unimplemented and require design and testing.
