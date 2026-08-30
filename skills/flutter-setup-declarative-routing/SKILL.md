---
name: flutter-setup-declarative-routing
description: Configure or review declarative Flutter routing, navigation state, redirects, nested shells, browser history, and mobile deep links. Use for MaterialApp.router, Router API, go_router, deep linking, or authenticated route flows.
---

# Flutter Declarative Routing

## Workflow

1. Inspect the existing router, supported platforms, navigation model, route names/paths, authentication state, and deep-link requirements.
2. Preserve the installed routing package and conventions when they support the requirement.
3. Define the route tree, typed parameters, nested navigation, error/not-found behavior, and restoration expectations before editing screens.
4. Keep redirect decisions deterministic and derived from trusted application state. Avoid navigation side effects during widget builds.
5. Distinguish replace/go behavior from push behavior and preserve expected back navigation.
6. Validate path/query parameters before use and define behavior for missing, malformed, or unauthorized targets.
7. Configure Android App Links, iOS Universal Links, or web URL strategy only for the target platforms in scope.
8. Test direct launch, refresh on web, back/forward, nested tab state, unauthenticated redirect, post-login continuation, and unknown routes as applicable.

## Decision Rules

- Use the core Router API or current project solution for simple routing.
- Use or preserve `go_router` when URL-addressable navigation, redirects, nested shells, web history, or deep links justify it.
- Keep route definitions near the app/navigation boundary and feature-specific destination builders near their feature when consistent with the project.
- Treat auth redirects as UX routing, not as authorization enforcement; the backend must still authorize data and actions.

## Guardrails

- Do not add `go_router` automatically to every Flutter app.
- Do not force-unwrap external route parameters.
- Do not create redirect loops between splash, login, onboarding, and protected routes.
- Do not claim deep linking works until platform association files/configuration and a real link launch are verified.
- Do not expose secrets or sensitive state in URLs.

## Evals

- `evals/trigger-cases.json`
