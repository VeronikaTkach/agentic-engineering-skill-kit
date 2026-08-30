---
name: flutter-add-integration-test
description: Add and run Flutter integration tests for cross-screen user flows on a real device, emulator, simulator, or browser. Use for integration_test scenarios, platform behavior, plugins, permissions, deep links, or release-critical flows.
---

# Flutter Integration Tests

## Workflow

1. Define the smallest high-value user journey and the target platforms it must prove.
2. Inspect existing `integration_test/`, test entry points, flavors, environment configuration, fixtures, and CI device setup.
3. Use the current `integration_test` approach supported by the project. Treat `flutter_driver` as legacy and preserve it only when maintaining an existing suite that requires it.
4. Make test data deterministic and isolated. Use a non-production backend or explicit fakes according to the test boundary.
5. Add stable semantic labels or keys only where user-visible finders cannot identify the target reliably.
6. Exercise behavior and verify outcomes across screen transitions, persistence, network state, plugins, permissions, or lifecycle events that define the scenario.
7. Run on the named device, emulator, simulator, or browser. Capture failures, logs, screenshots, and target details when supported.
8. Re-run enough to detect obvious flakiness and document external dependencies.

## MCP Use

When the Dart and Flutter MCP server is available, it may help launch the app, inspect the widget tree, and explore actions before encoding the permanent test. MCP exploration does not count as a passing committed integration test.

## Guardrails

- Do not enable legacy Flutter Driver extensions in the production entry point unless the existing test architecture explicitly requires it.
- Do not run integration tests against production data or destructive services without explicit authorization and isolation.
- Do not rely only on text that changes with localization when a stable semantic target is appropriate.
- Do not use unbounded `pumpAndSettle` assumptions around infinite animations or background work.
- Do not claim an integration test passed if it was only compiled, mocked as a widget test, or not run on a target.

## Output

Report the scenario, target and SDK, data/environment boundary, command or runner used, result, flakiness observations, skipped platforms, and residual risk.

## Evals

- `evals/trigger-cases.json`
