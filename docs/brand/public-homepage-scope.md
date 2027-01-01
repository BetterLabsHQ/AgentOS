# Public Homepage — Animation and Download Scope

**Status:** Owner clarification recorded on 2027-01-01.

## Scope decision

The cinematic animations and motion design discussed for BetterLabs and AgentHQ are intended **only for the public-facing homepage / marketing website**. This is the place where visitors get information about the studio and its products and can choose the relevant platform or download route.

The animations are **not** intended to be added to the actual applications, product dashboards, or in-product user interfaces as part of this decision.

## Homepage responsibilities

- Introduce BetterLabs and explain the studio and its work.
- Present AgentHQ and explain what the product offers.
- Use restrained, premium motion to support the public-facing presentation.
- Let visitors select the appropriate platform or distribution/download option.

## Platform and distribution choices mentioned

The owner mentioned choices for:
- Mac / macOS
- iOS
- Apple (Apple ecosystem; exact meaning and destination to be clarified in implementation)
- GitHub

These are recorded as requested choice categories, not as confirmation that every download package or store listing already exists. The exact labels, supported targets, and destinations must be confirmed before implementation.

## Motion-design guidance

- Keep animation on the homepage only.
- BetterLabs: restrained logo reveal, subtle abstract motion, and light scroll/hover interactions.
- AgentHQ: subtle hub-and-node animation and restrained visual explanation of agent coordination.
- Preserve the approved dark-tech palette and avoid excessive glow or distracting movement.
- Ensure responsive performance and respect reduced-motion preferences.

## Boundary

This decision defines the scope of the marketing homepage. It does not define the technical packaging, App Store availability, GitHub release setup, or product UI behavior, and it does not rename the existing AgentOS repository.


## Video inspiration — selected homepage motion direction

**Status:** Direction approved for documentation on 2027-01-01. This records the motion ideas selected from the supplied design-inspiration video; it is not a finished animation specification or a commitment to reproduce the reference effects literally.

### Motion patterns to use selectively

1. **Elements separate and reassemble.** Use this as a visual metaphor for AgentHQ: individual agent nodes or components move apart briefly and then reconnect into the central hub, communicating coordination.
2. **Scroll-triggered typography.** Use restrained heading and text transitions to guide visitors through the BetterLabs story and the product presentation. Keep copy readable and avoid making visitors wait for text to resolve.
3. **Depth and spatial transitions.** Use subtle 3D depth or spatial movement in the homepage hero and between selected sections. The effect should support the story rather than become a spectacle.

### Proposed homepage sequence

- On entry, reveal the BetterLabs identity with a restrained logo/abstract-motion treatment.
- As the visitor scrolls, transition the visual focus from the studio to AgentHQ.
- Present AgentHQ's hub-and-node concept; selected elements can separate and reconnect to illustrate multiple agents coordinating through one hub.
- Follow with clear product information and the platform / download choices.

### Guardrails

- These effects belong only to the public-facing BetterLabs / AgentHQ marketing homepage, not the applications, dashboards, or product UI.
- Keep motion selective, short, purposeful, and consistent with the approved Graphite / Slate palette and Steel Blue / Sage accents.
- Avoid excessive glow, constant movement, distracting transitions, or animations that delay access to product and download information.
- Optimize for mobile and responsive performance; provide reduced-motion behavior for visitors who prefer less animation.
- Treat the supplied video as inspiration for interaction patterns, not as a request to copy its exact designs or assets.

GitHub source: [docs/brand/public-homepage-scope.md](https://github.com/BetterLabsHQ/AgentOS/blob/main/docs/brand/public-homepage-scope.md)


## Hosting decision — public BetterLabs homepage

**Status:** Owner-approved initial hosting decision, 2027-01-01.

- The public-facing BetterLabs / AgentHQ marketing homepage will initially be published with **GitHub Pages**.
- GitHub remains the central repository and source of truth for the website source code.
- ChatGPT contributes directly to the development workflow: architecture, layout and component implementation, animations, code changes, and code reviews. A website builder such as Emergent is not a required part of this plan and has not been selected as the mandatory implementation platform.
- Expected initial public URL format: `https://<GitHub-owner>.github.io/`. The exact URL depends on the final repository / account configuration and must be verified when Pages is enabled.
- A custom domain may be connected later, once selected and configured.
- GitHub Pages is intended for the static marketing homepage. It does not itself provide a backend or database.
- The AgentHQ application is kept technically separate. If it requires backend services, authentication, databases, or server-side AI integrations, its hosting architecture will be selected separately.

This records the initial hosting decision; it does not claim that GitHub Pages has already been enabled or that the website is published.
