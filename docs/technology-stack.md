# AgentOS — Approved MVP Technology Direction

**Owner decision: 2027-01-01**

The owner approved Cloudflare as the technical foundation to pursue for the first AgentOS MVP, with the following proposed stack:

| Layer | Selected direction | Responsibility |
|---|---|---|
| Frontend | React + Vite + TypeScript | Browser application and dashboard |
| Backend/API | Hono on Cloudflare Workers | Typed HTTP API and server-side control plane |
| Durable orchestration | Cloudflare Workflows | Multi-step task execution, pauses, retries, and resumption |
| Database | Cloudflare D1 | Application records and relational persistence |
| Authentication | Better Auth, subject to compatibility validation | User identity and sessions |
| Object storage | Cloudflare R2, only if needed | Larger artifacts and uploaded files |
| Model integration | Provider-neutral adapter layer | Model/provider switching and cost controls |

## Decision scope

This is the approved direction for the MVP technical foundation, not evidence that the application has been implemented, deployed, or proven production-ready. The stack must be validated in a minimal vertical slice before broader implementation.

Cloudflare Workflows is the preferred orchestration candidate because AgentOS needs durable multi-step work, human approval pauses, and controlled resumption. The application must preserve the owner-confirmed order: RoastMe intake and improved proposal → explicit requester approval → Jarvis planning and agent execution.

## Strict €0 cash-budget constraint

The first implementation must be designed to run within currently available free tiers and must not incur charges. Before enabling any resource:
- verify current official pricing, quotas, eligibility, and commercial-use terms;
- configure usage limits and alerts where available;
- avoid paid trials, automatic upgrades, and resources that can silently incur charges;
- keep model/API usage disabled or mocked until a genuinely free, permitted model route is verified;
- document what happens when a free quota is exhausted.

Free-tier availability is not a guarantee of permanent zero-cost production operation. A local prototype may be feasible at €0; a public production SaaS with reliable model usage, email, monitoring, backups, and support is not yet demonstrated to be sustainably free.

## Validation gates before implementation expands

1. Build a minimal React/Vite frontend and Hono Worker endpoint.
2. Verify D1 migrations, persistence, and workspace-scoped access patterns.
3. Prove a Workflow can pause for an explicit human approval task and resume safely.
4. Validate Better Auth compatibility and secure session handling on the chosen deployment target.
5. Test R2 only if artifact requirements justify it.
6. Measure model-call count and cost separately; preserve a provider-neutral interface.
7. Perform security, privacy, quota-exhaustion, and failure-mode reviews.

## Not yet decided

- Production deployment configuration and custom domain.
- Email notification provider and its free-tier suitability.
- Exact model providers/models and any API credentials.
- Production data region, retention, backup, and deletion policy.
- Whether R2 is required in the first vertical slice.
- Whether any paid service will ever be approved.

No paid service, subscription, trial, or charge is authorized by this decision.
