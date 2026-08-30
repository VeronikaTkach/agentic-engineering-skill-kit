---
name: flutter-implement-json-serialization
description: Implement and review typed JSON serialization boundaries in Flutter and Dart. Use for API DTOs, fromJson/toJson mapping, json_serializable or Freezed generation, schema changes, and parsing failures.
---

# Flutter JSON Serialization

## Workflow

1. Inspect existing model conventions, generators, `build_runner` configuration, API examples, and null-safety assumptions.
2. Choose manual mapping for a small stable model or preserve the project's established generator for larger, nested, or frequently changing schemas.
3. Separate transport DTOs from domain models when their fields, nullability, naming, or lifecycle differ.
4. Validate the decoded top-level shape before reading fields.
5. Model required, optional, nullable, enum, date, number, and unknown-field behavior explicitly.
6. Map parse failures to a typed boundary error with safe context; do not expose credentials or full sensitive payloads.
7. Add round-trip and malformed-payload tests, including missing, null, wrong-type, unknown-enum, and numeric edge cases that matter to the contract.
8. Run the project's generator when used, then format, analyze, and test. Check generated-file drift.

## Decision Rules

- Preserve `json_serializable`, Freezed, built_value, or another established generator.
- Do not add code generation for one trivial stable model without a concrete benefit.
- Use `Map<String, Object?>` at untrusted boundaries when practical; narrow types through validation or pattern matching.
- Parse large payloads off the UI isolate only after measuring or identifying a realistic frame-time risk.
- Define whether unknown enum values fail, map to a sentinel, or remain forward-compatible.

## Guardrails

- Do not scatter raw `dynamic` casts through widgets or business logic.
- Do not silently default malformed required fields to valid-looking values.
- Do not assume all JSON numbers are Dart `int` values.
- Do not hand-edit generated files.
- Do not log complete authentication, payment, health, or other sensitive payloads on parse failure.

## Evals

- `evals/trigger-cases.json`
