# AgentOS

**A BetterLabs AI workforce platform.**

AgentOS is a browser-based workspace for assembling, coordinating, and supervising teams of AI agents. Its core is a multi-agent runtime with explicit human control, shared project context, task handoffs, and an extensible plugin system.

## Core agents

- **Jarvis — AI Coordinator:** turns user goals into plans, delegates tasks to suitable agents, tracks execution, resolves handoffs, and presents consolidated results. Jarvis must respect workspace permissions and approval gates.
- **RoastMe — Critical Analyst:** independently challenges assumptions, reviews agent outputs, identifies defects and contradictions, and returns actionable findings. RoastMe is an evaluator, not an unrestricted executor.

## Product principles

1. Human authority over consequential actions.
2. Least-privilege permissions for agents and plugins.
3. Transparent task ownership, status, evidence, and decisions.
4. Provider- and model-independent agent interfaces where practical.
5. Official BetterLabs plugins first; a reviewed community marketplace later.
6. Reproducible, auditable workflows rather than opaque agent activity.

## Initial scope

The first milestone is an architecture and working vertical slice: a user submits a task, Jarvis creates a plan, specialist agents receive scoped tasks, RoastMe reviews the results, and Jarvis returns a report with approval requests where needed.

## BetterLabs AIvengers — Development Team

The AI systems BetterLabs uses to develop AgentOS are documented separately from the product's runtime agents. See [docs/ai-development-team.md](docs/ai-development-team.md) for the confirmed six-member team, role profiles, responsibilities, boundaries, and handoff rules.

## Status

Early project scaffold. No production agent runtime, authentication, database, marketplace, or deployment is implemented yet.

See [docs/architecture.md](docs/architecture.md), [agents/jarvis/AGENT.md](agents/jarvis/AGENT.md), [agents/roastme/AGENT.md](agents/roastme/AGENT.md), [docs/plugin-system.md](docs/plugin-system.md), and [docs/ai-development-team.md](docs/ai-development-team.md).
