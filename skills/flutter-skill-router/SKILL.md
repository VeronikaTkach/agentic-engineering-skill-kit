---
name: flutter-skill-router
description: Route Flutter application work to the narrowest relevant Flutter skills. Use for broad Flutter features, new Flutter apps, multi-area Flutter changes, or when the correct Flutter workflow is unclear.
---

# Flutter Skill Router

## Purpose

Use this as the entry point for Flutter work that spans multiple concerns or has not yet been classified. Do not implement framework details from this router; select and read the narrow skills that own them.

## Intake

Before routing, determine from the request and repository:

- target platforms: Android, iOS, web, desktop, or a subset
- change type: new app, feature, bug, refactor, review, or test
- existing architecture and state-management approach
- networking, local storage, authentication, offline, deep-link, and localization needs
- available Flutter/Dart version, devices, emulators, browsers, and MCP tools

Ask only for decisions that cannot be inferred safely and would materially change the implementation.

## Routing Table

- New project structure, feature boundaries, state ownership, repositories, or refactoring: `flutter-apply-architecture-best-practices`.
- Adaptive UI across window sizes, orientations, foldables, web, or desktop: `flutter-build-responsive-layout`.
- Overflow, unbounded constraints, keyboard/inset, or ParentData errors: `flutter-fix-layout-issues`.
- JSON models, DTO mapping, code generation, or parsing boundaries: `flutter-implement-json-serialization`.
- REST calls, API clients, timeouts, cancellation, retries, or network errors: `flutter-use-http-package`.
- Router configuration, nested navigation, redirects, browser history, or deep links: `flutter-setup-declarative-routing`.
- ARB files, generated localizations, locale selection, plurals, or formatted messages: `flutter-setup-localization`.
- Isolated visual states and Widget Previewer support: `flutter-add-widget-preview`.
- Widget rendering and interaction tests: `flutter-add-widget-test`.
- Cross-screen flows on a device, emulator, or browser: `flutter-add-integration-test`.

Use multiple skills when the task genuinely crosses their boundaries. Keep one owner for each decision.

## Kit Integration

- Use `spec-driven-development` first for a broad or unclear product change.
- Use `testing-patterns` to choose test levels; use the Flutter test skills to implement them.
- Use `agent-security-review` for authentication, tokens, sensitive local data, permissions, payments, push, or production services.
- Use `pwa-rules` in addition to Flutter skills only for Flutter web installability, service-worker, caching, offline, or update behavior.
- Use `code-review` for broad diff and merge-readiness review. Do not use `typescript-code-review` for Dart code.
- For pure Dart tooling tasks, use official Dart skills when installed. Do not invent a missing local skill.

## Version-Sensitive Guidance

Treat package APIs, Flutter commands, platform configuration, and generated-file conventions as version-sensitive. Inspect `pubspec.yaml`, SDK constraints, lockfiles, and existing project code. Consult official Flutter/Dart documentation or the Dart and Flutter MCP server when current API details matter.

## Completion

Run the checks supported by the project, normally:

```bash
dart format --output=none --set-exit-if-changed .
flutter analyze
flutter test
```

Add target-specific build, device, emulator, browser, or integration checks when the change requires them. Report skipped checks and residual platform risk.

## Guardrails

- Preserve the project's established architecture and packages unless a change is justified and approved.
- Do not add a state-management, routing, serialization, networking, or testing package merely because a skill mentions it.
- Do not claim support for a platform that was not built or exercised when platform behavior is part of the change.
- Do not place secrets in the Flutter client, generated assets, or source-controlled configuration.

## Evals

- `evals/trigger-cases.json`
