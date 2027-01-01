# AgentOS — MVP Workflow

## Product direction

AgentOS is intended as an all-in-one AI-workforce workspace for developers, small teams, and start-ups. It should support workflows such as software development, project management, research, and analysis.

**Scope note:** This is the long-term product direction, not a commitment to implement every workflow in the first release. The MVP should prove one coherent end-to-end orchestration flow and expand by validated use cases.

## Owner-confirmed intake and approval flow (2027-01-01)

1. **Task submission:** The developer/user enters a task and its desired outcome.
2. **RoastMe intake analysis:** Before execution planning, RoastMe examines the request for ambiguity, contradictions, missing requirements, feasibility concerns, dependencies, risks, and acceptance criteria.
3. **Clarification:** If decision-relevant information is missing or ambiguous, RoastMe asks focused follow-up questions. It must not invent requirements or silently fill material gaps. It should use known workspace/project context first and ask only what is necessary.
4. **Improved work proposal:** RoastMe creates a revised, structured work proposal based on the request, available context, and clarified answers. It explains material changes and makes assumptions and unresolved questions visible.
5. **Developer review and approval:** The developer can edit the proposal or request changes. Explicit approval is mandatory before Jarvis begins execution planning or dispatching agents. No approval means no execution.
6. **Jarvis planning:** After approval, Jarvis converts the approved proposal into an execution plan with tasks, dependencies, responsible agents, required tools/permissions, and acceptance criteria.
7. **Specialist execution:** Jarvis delegates scoped work to suitable agents under least-privilege permissions and records outputs as traceable artifacts.
8. **QA and review:** Copilot/QA performs the assigned technical checks. RoastMe may review important milestones or outputs against the approved proposal and evidence.
9. **Result and approval gates:** Jarvis presents the result, status, evidence, and remaining issues. Consequential external actions still require the appropriate human approval.

## Non-negotiable behavior

- RoastMe is an upfront requirements analyst and proposal improver, not merely a final-stage critic.
- Clarification questions are targeted, sequential, and limited to information that materially affects the proposal or safe execution.
- The improved proposal is not treated as approved merely because RoastMe generated it.
- The developer retains control over the intended outcome and must explicitly approve the proposal before execution.
- Jarvis must not start agents, create external side effects, or treat silence as consent before approval.
- The approved proposal becomes the baseline for Jarvis planning, execution, QA, and subsequent RoastMe reviews.
- Any material scope change during execution must be surfaced to the developer for approval before proceeding.
- Preserve traceability between original request, clarification answers, proposal versions, approval, execution plan, agent outputs, reviews, and final result.

## MVP implementation guidance

Build the workflow as a vertical slice: task input → RoastMe analysis and clarification → improved proposal → developer edit/approval gate → Jarvis plan → one or more specialist executions → QA/review → traceable result.

Do not attempt to deliver every possible all-in-one workflow in the first MVP. Keep the architecture extensible, then validate and add concrete workflows incrementally.

## Confirmed decisions vs. open questions

### Confirmed by the project owner

- Long-term product direction: all-in-one support for software development, project management, research, and analysis.
- RoastMe must run before Jarvis execution planning.
- RoastMe creates an improved work proposal rather than only listing problems.
- RoastMe asks focused follow-up questions when material information is missing or ambiguous.
- The developer must explicitly approve the improved proposal; editing or requesting changes is allowed.
- Jarvis starts planning/execution only after that approval.

### Still open

- Which concrete use case should be the first MVP demonstration.
- Exact proposal schema, versioning, and approval UI.
- Which agent integrations and tools are included in the first vertical slice.
- Which milestone outputs require an additional RoastMe review.
- Detailed execution policies, retry limits, and approval thresholds.

These open items are not implied to be decided by the all-in-one direction.
