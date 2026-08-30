---
name: flutter-add-widget-preview
description: Add or review Flutter Widget Previewer scenarios for isolated UI states. Use for @Preview annotations, reusable preview fixtures, theme/locale/size variants, or previewability problems.
---

# Flutter Widget Previews

## Workflow

1. Verify the installed Flutter SDK supports the intended preview API and inspect existing preview conventions.
2. Choose representative states: default, loading, empty, error, long text, large text, light/dark theme, locale, and relevant window sizes.
3. Make dependencies injectable so the preview does not require production services, credentials, native plugins, or uncontrolled global state.
4. Add the narrowest preview target and reuse fixtures or preview annotations when repetition is meaningful.
5. Keep preview-only data deterministic and clearly non-production.
6. Launch the project's supported preview workflow, inspect rendering and console errors, and verify interaction where relevant.
7. Run formatting and analysis after adding annotations or fixtures.

## Guardrails

- Treat Widget Previewer APIs and commands as version-sensitive; verify them against the installed SDK or official docs.
- Do not add production behavior solely to satisfy a preview.
- Do not call live APIs, analytics, payments, or push services from previews.
- Do not include real user data, tokens, or secrets in preview fixtures.
- Do not claim a preview was visually verified if the previewer was not launched.
- A preview is not a replacement for widget tests, accessibility checks, or device validation.

## Output

Report preview states added, dependencies stubbed, previewer/IDE check performed, and any unsupported native or platform behavior.

## Evals

- `evals/trigger-cases.json`
