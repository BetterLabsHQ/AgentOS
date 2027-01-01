# AgentOS — Development Toolchain

## Owner-approved development direction (2027-01-01)

BetterLabs will use a code-first workflow with GitHub as the authoritative source for application code and merged implementation changes.

### Approved roles and tools

- **Figma — product design:** create wireframes, interaction flows, screen designs, and reusable UI patterns. Figma is a design/prototyping tool, not the production application runtime or source of truth for application code.
- **GitHub — source control and collaboration:** keep the application source, tests, technical documentation, issues, branches, and pull requests in the AgentOS repository. Changes are developed in reviewable branches and merged only after the required checks and approvals.
- **Claude — Lead Developer:** primary owner of application implementation. Claude should work directly against the repository/branch workflow, deliver small reviewable changes, and include tests and implementation notes. Avoid ZIP-based handoffs as the normal development loop.
- **GitHub Copilot — QA Engineer:** regular test execution/evaluation, regression checks, bug reproduction, and ordinary code/PR reviews.
- **DeepSeek — RoastMe / Critical Reviewer:** independent critical review for significant architecture, security, permission, orchestration, plugin, and data-isolation changes. It does not replace routine QA.
- **Grok — Technical Analyst:** may be used for bounded prototypes or technical experiments when explicitly assigned. Grok Build is not the canonical production codebase or default implementation workflow.
- **Preview and deployment platform — undecided:** use preview deployments to validate changes before production. Vercel is a candidate only; the hosting provider and deployment architecture are not selected until framework, persistence, security, data region, free-tier constraints, and ongoing cost have been checked.

### Expected implementation loop

1. Define the feature, acceptance criteria, permissions, and relevant user flow.
2. Design or prototype the UI in Figma where useful.
3. Create or use a scoped GitHub branch.
4. Claude implements the approved scope directly in the repository.
5. Automated tests and Copilot QA evaluate the change; findings are fixed and retested.
6. DeepSeek independently reviews changes when the risk level or task requires it.
7. Open a pull request with evidence, test results, limitations, and screenshots/preview links where useful.
8. Merge only after required checks and human review.
9. Deploy to a preview environment, then promote to production only after explicit release approval.

### Tool-selection boundaries

- **Wix is not the primary platform** for building the AgentOS application. A separate marketing landing page could be evaluated independently, but must not become the application architecture.
- **Figma is for design and prototyping**, not a substitute for backend implementation, security controls, or a functioning agent runtime.
- **Grok Build is optional for prototypes**, not the authoritative source of application code.
- **ZIP files are not the normal development workflow.** They may be used for explicit exports or delivery packages, but repository history, review, and traceability stay in GitHub.
- **GitHub is the source of truth for code.** Notion records product context, decisions, and progress; it does not override the code that is actually merged.

### Budget and validation constraints

The approved toolchain is a workflow direction, not confirmation that every service is free or available under the user's current accounts. Before choosing paid or production services, validate:
- current free-tier limits, billing triggers, and usage caps;
- framework and runtime compatibility;
- authentication, database, storage, email, logs, backups, and monitoring costs;
- privacy terms, data location, access control, and export/backup options;
- whether a usable prototype and MVP can be built and tested with a strict €0 cash budget.

Do not start a paid trial, create a paid resource, or incur a charge without explicit owner approval.

## Current status

This document records the approved development approach. It does not mean Figma designs, application code, automated tests, hosting, or deployment have already been created. The repository remains an early scaffold until those items are implemented and verified.
