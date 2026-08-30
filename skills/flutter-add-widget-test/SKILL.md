---
name: flutter-add-widget-test
description: Add focused Flutter widget tests with WidgetTester for rendering, state, validation, accessibility, and user interactions. Use for component or screen behavior that does not require a real device or full backend.
---

# Flutter Widget Tests

## Workflow

1. Define the behavior and failure the test protects before selecting finders or pumps.
2. Build the smallest realistic harness with required theme, localization, navigation, providers, and media constraints.
3. Inject fake repositories, clocks, storage, or clients at application boundaries; do not mock the widget under test.
4. Assert observable UI and interaction behavior, including initial, loading, success, error, empty, disabled, and retry states that matter.
5. Prefer semantic finders, text, labels, roles, types, or stable keys over widget-tree position.
6. Use `pump` for known frame progression. Use `pumpAndSettle` only when the tree is expected to settle and no indefinite animation exists.
7. Include relevant narrow-width, large-text, theme, or locale variants for layout-sensitive widgets.
8. Run the focused test, then the related suite, format, and analyze.

## Guardrails

- Do not assert private fields, implementation details, or exact widget nesting without a contract reason.
- Do not add arbitrary delays to make asynchronous tests pass.
- Do not overuse global mocks that leak state between tests.
- Do not replace integration tests with widget tests when platform plugins, real navigation, permissions, or native lifecycle are essential.
- Do not update golden baselines without inspecting the rendered difference.

## Output

Report the behavior covered, test boundary and fakes used, commands run, and gaps requiring integration or device validation.

## Evals

- `evals/trigger-cases.json`
