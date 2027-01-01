# AgentOS

**A BetterLabs AI workforce platform.**

AgentOS is a browser-based workspace for assembling, coordinating, and supervising teams of AI agents. Its core is a multi-agent runtime with explicit human control, shared project context, task handoffs, and an extensible plugin system.

## Core agents

- **Jarvis — AI Coordinator:** after the user approves RoastMe's improved work proposal, turns the approved request into a plan, delegates tasks to suitable agents, tracks execution, and presents consolidated results. Jarvis must respect workspace permissions and approval gates.
- **RoastMe — Intake Analyst and Critical Reviewer:** analyses requests before execution, asks targeted clarification questions when material information is missing, creates an improved work proposal for developer approval, and reviews important plans and outputs. RoastMe is an evaluator and proposal improver, not an unrestricted executor.

## Product principles

1. Human authority over consequential actions, explicit approval before task execution, and actionable human-in-the-loop tasks.
2. Least-privilege permissions for agents and plugins.
3. Transparent task ownership, status, evidence, and decisions.
4. Provider- and model-independent agent interfaces where practical.
5. Official BetterLabs plugins first; a reviewed community marketplace later.
6. Reproducible, auditable workflows rather than opaque agent activity.

## Product direction and MVP

The long-term direction is an all-in-one workspace for developers, small teams, and start-ups, supporting software development, project management, research, and analysis.

The first MVP workflow accepts general work orders across domains and routes approved work to suitable capabilities. The flow is: user submits a task → RoastMe analyses and clarifies it → RoastMe creates an improved work proposal → developer edits or explicitly approves → Jarvis plans → specialist agents execute → human tasks/approval gates when needed (dashboard + email notifications) → QA/Review → traceable result.

The developer's explicit approval is required before Jarvis begins execution. See [docs/mvp-workflow.md](docs/mvp-workflow.md) for the owner-confirmed workflow, human-task notifications, and open MVP questions.

## BetterLabs AIvengers — Development Team

The AI systems BetterLabs uses to develop AgentOS are documented separately from the product's runtime agents. See [docs/ai-development-team.md](docs/ai-development-team.md) for the confirmed six-member team, role profiles, responsibilities, boundaries, and handoff rules.

## Status

Early project scaffold. No production agent runtime, authentication, database, marketplace, or deployment is implemented yet.

See [docs/development-toolchain.md](docs/development-toolchain.md) for the owner-approved code-first development workflow and tool responsibilities. See [docs/architecture.md](docs/architecture.md), [agents/jarvis/AGENT.md](agents/jarvis/AGENT.md), [agents/roastme/AGENT.md](agents/roastme/AGENT.md), [docs/plugin-system.md](docs/plugin-system.md), and [docs/ai-development-team.md](docs/ai-development-team.md).


## MVP technology direction

The owner approved Cloudflare as the technical foundation to pursue for the first MVP. The proposed stack is React + Vite + TypeScript, Hono on Cloudflare Workers, Cloudflare Workflows, D1, and Better Auth subject to validation. R2 is optional. This remains a technology direction to validate, not an implemented or production-ready stack. The strict €0 cash-budget constraint applies; no paid services or trials are authorized. See [docs/technology-stack.md](docs/technology-stack.md).
