---
name: flutter-apply-architecture-best-practices
description: Structure or refactor Flutter applications with explicit feature boundaries, state ownership, data access, and testable dependencies. Use for new Flutter apps, substantial features, architecture decisions, or scalability refactors.
---

# Flutter Architecture

## Workflow

1. Inspect `pubspec.yaml`, `lib/`, tests, dependency injection, routing, persistence, and state-management patterns.
2. Identify feature boundaries, data sources, shared UI, domain rules, and platform-specific behavior.
3. Preserve the established architecture when it remains workable. Explain the concrete problem before replacing it.
4. For a non-trivial feature, separate presentation, state/application logic, and data access so each can be tested at its boundary.
5. Keep domain rules independent from widgets and transport DTOs when the distinction reduces real coupling.
6. Inject repositories, clients, clocks, storage, and platform adapters instead of constructing them deep inside widgets.
7. Define loading, empty, success, error, stale, and retry states that the feature actually needs.
8. Add focused tests for state transitions and repository contracts.
9. Run formatting, analysis, tests, and relevant builds.

## Decision Rules

- Use local widget state for short-lived UI state owned by one widget subtree.
- Reuse the project's Provider, Riverpod, Bloc, Redux, Signals, or other state approach when present.
- Add a state-management package only when the existing approach cannot meet an identified need and the tradeoff is approved.
- Add use-case/interactor classes only for reused or complex business operations; simple CRUD does not require a ceremonial layer.
- Keep API models separate from domain models when schemas, nullability, versioning, or naming differ materially.
- Isolate platform channels and plugins behind small interfaces when business logic depends on them.

## Guardrails

- Do not impose MVVM, Clean Architecture, or `ChangeNotifier` as a universal default.
- Do not create layers that only forward calls without enforcing a boundary or simplifying tests.
- Do not fetch data or perform persistent writes from widget `build` methods.
- Do not hide errors in nullable return values when callers need to distinguish failure from absence.
- Do not migrate unrelated features while implementing one feature.

## Output

Report the selected structure, state ownership, dependency boundaries, intentional deviations from the existing project, checks run, and residual risks.

## Evals

- `evals/trigger-cases.json`
