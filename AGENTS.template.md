# Agent Instructions

Use this project with the shared skill library in:

```text
./agent-skill-kit/skills
```

Before starting substantial work, read:

```text
./agent-skill-kit/skill-library-map.md
```

These skills are project-local files. If your agent runtime cannot invoke them as registered native skills, read the relevant file directly:

```text
./agent-skill-kit/skills/<skill-name>/SKILL.md
```

## Optional Project Context

This skill kit is project-agnostic and works without additional project files.

If the repository includes project-specific context files, read them after this file and before substantial work:

- `AGENTS.project.md`
- `PROJECT_PLAN.md`
- `DEPLOYMENT_PLAN.md`
- `docs/project-brief.md`

Project-specific context may define product goals, stack choices, scope boundaries, deployment targets, security requirements, or delivery phases.

If none of these files exist, proceed using this `AGENTS.md`, `agent-skill-kit/skill-library-map.md`, and the narrowest relevant skill for the user's request.

When project-specific instructions conflict with this file, follow the more specific project instruction unless it weakens safety, security, review discipline, or explicit user instructions.

## Skill Routing

Use the narrowest relevant skill:

- `spec-driven-development` before coding unclear features.
- `react-enterprise-rules` for React, TypeScript frontend, FSD, Redux, Tailwind, shadcn/ui, Radix.
- `frontend-production-review` for senior frontend production reviews with architecture, code quality, tests, and performance sections.
- `nextjs-route-handler-proxy` for Next.js App Router route handlers that proxy backend APIs and keep `API_URL` server-side.
- `pwa-rules` for PWA manifest, service workers, cache strategy, offline UX, installability, and update behavior.
- `flutter-skill-router` as the entry point for broad, new, or multi-area Flutter application work.
- `flutter-apply-architecture-best-practices` for Flutter feature boundaries, state ownership, repositories, and substantial refactors.
- `flutter-build-responsive-layout` for adaptive Flutter UI across mobile, tablet, foldable, web, and desktop sizes.
- `flutter-fix-layout-issues` for Flutter overflow, unbounded constraints, ParentData, keyboard, and inset failures.
- `flutter-implement-json-serialization` for typed Flutter/Dart API models and JSON mapping.
- `flutter-use-http-package` for Flutter REST clients and transport error handling, regardless of whether the project uses `http`, Dio, or another established client.
- `flutter-setup-declarative-routing` for Flutter Router API, go_router, nested navigation, and deep links.
- `flutter-setup-localization` for Flutter ARB resources, generated localization, plurals, and locale formatting.
- `flutter-add-widget-preview` for isolated Flutter Widget Previewer states.
- `flutter-add-widget-test` for Flutter WidgetTester rendering and interaction tests.
- `flutter-add-integration-test` for Flutter cross-screen flows on devices, emulators, simulators, or browsers.
- `nestjs-backend-rules` for NestJS backend code.
- `database-design-rules` for PostgreSQL, Prisma, Supabase, schema, migrations, indexes.
- `testing-patterns` for unit, integration, e2e, Playwright, and regression test strategy.
- `browser-test-cases` for `.claude/test-cases.json` browser scenario execution and analysis.
- `typescript-code-review` for focused TypeScript code review.
- `code-review` for quick PR triage and merge readiness.
- `staged-review` for complex reviews with feedback checkpoints.
- `pr-impact-review` for independent PR review, downstream impact, and a consolidated report.
- `agent-security-review` for auth, secrets, sensitive data, MCP/tools, production actions.
- `mcp-tool-consumption` for MCP adoption, debugging, permissions, and tool governance.
- `observability-rules` for traces, audit logs, cost, eval telemetry, and debugging.
- `a2a-agent-design` for Agent Cards, registries, and remote specialist agents.
- `a2ui-patterns` for safe agent-generated UI and trusted component catalogs.
- `agentic-commerce-rules` for agentic payments, ordering, spending limits, receipts, and approvals.

## Workflow

For new features:

1. Start with `spec-driven-development`.
2. Use implementation skills for the affected layer.
3. Use `nextjs-route-handler-proxy` when the feature touches Next.js App Router proxy routes.
4. Use `pwa-rules` when the feature touches installability, service workers, cache storage, offline behavior, or app update UX.
5. For Flutter work, use `flutter-skill-router` when routing is unclear or multiple Flutter concerns are involved, then read only the selected narrow Flutter skills.
6. Use `testing-patterns`.
7. Use `browser-test-cases` when validating saved browser scenarios.
8. Use `typescript-code-review` for TypeScript changes; do not apply it to Dart code.
9. Use `frontend-production-review` for senior web frontend production reviews.
10. Use `agent-security-review` when sensitive data, permissions, tools, production, or external actions are involved.
11. Choose the PR review mode from the skill library map before merge.

## Guardrails

- Do not perform destructive actions without explicit approval.
- Do not add dependencies without explaining why.
- Do not use unverified public MCP servers with production data.
- Keep diffs focused.
- Add or update tests for meaningful behavior changes.
- Report assumptions, checks run, and residual risk.
