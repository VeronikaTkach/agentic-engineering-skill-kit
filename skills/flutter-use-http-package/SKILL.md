---
name: flutter-use-http-package
description: Implement or review Flutter REST networking with the project's HTTP client. Use for API clients, request/response handling, authentication headers, timeouts, cancellation, retries, uploads, and network error mapping.
---

# Flutter HTTP Networking

## Workflow

1. Inspect the existing client (`http`, Dio, Chopper, Retrofit, or another package), environment configuration, interceptors, and repository boundaries.
2. Preserve the current client unless a replacement solves a documented need and is approved.
3. Keep base URLs and non-secret build configuration outside widgets. Never embed private credentials in the client application.
4. Implement requests behind an injectable client/service boundary with typed inputs and outputs.
5. Define success status ranges, decoding, empty responses, server validation errors, authentication failures, rate limits, timeouts, cancellation, and offline behavior.
6. Apply retries only to safe/idempotent operations and use bounded backoff. Do not retry validation or authorization failures.
7. Map transport failures into application errors that UI/state code can handle without parsing strings.
8. Test requests with a fake/mock transport at the client boundary and add integration coverage where contract risk warrants it.
9. Run formatting, analysis, tests, and a real request against a non-production environment when available and authorized.

## Platform Checks

- Verify Android network permissions and cleartext policy when relevant.
- Verify Apple platform transport security and macOS entitlements when relevant.
- Verify Flutter web CORS, cookie, and browser credential behavior with the real deployment origin.
- For uploads or large payloads, consider streaming, limits, progress, cancellation, and memory pressure.

## Guardrails

- Do not bind API calls directly to widget `build` execution.
- Do not create a new client for every request.
- Do not put secrets, service-account keys, or trusted backend credentials in Flutter code or assets.
- Do not log tokens, cookies, authorization headers, or sensitive bodies.
- Do not return `null` for every failure when callers need actionable error states.
- Do not use `FutureBuilder` as an architectural requirement; integrate with the project's state model.

## Evals

- `evals/trigger-cases.json`
