---
name: flutter-build-responsive-layout
description: Build adaptive Flutter layouts from available constraints across mobile, tablet, foldable, web, and desktop windows. Use for responsive screens, breakpoint behavior, large-screen composition, text scaling, and input-mode adaptation.
---

# Flutter Responsive Layout

## Workflow

1. Identify supported platforms, minimum window sizes, orientation needs, text scaling, keyboard behavior, and input methods.
2. Inspect parent constraints before choosing a responsive primitive.
3. Use `LayoutBuilder` for decisions based on allocated space and `MediaQuery.sizeOf` for app-window information.
4. Define a small set of content-driven breakpoints and centralize them when multiple screens share them.
5. Use `Expanded`, `Flexible`, constraints, slivers, and lazy builders according to the parent layout contract.
6. Constrain readable content on large windows and adapt navigation or information density when space permits.
7. Verify narrow width, large text, landscape, keyboard open, split-screen, and at least one large-window state relevant to the app.
8. Add widget or golden tests for important breakpoint behavior.

## Guardrails

- Base layout decisions on available space, not device labels such as phone or tablet.
- Do not lock orientation unless it is a confirmed product requirement and platform consequences are accepted.
- Do not fix responsiveness with scattered screen-width checks or arbitrary fixed dimensions.
- Do not use `SingleChildScrollView` as a blanket fix for every overflow.
- Do not render large or unknown collections with eager `Column` children.
- Preserve touch targets, focus order, keyboard access, semantics, and text scaling.

## Verification

Run `flutter analyze` and relevant widget tests. Exercise real window resizing or representative device sizes when available. State which sizes and platforms were not checked.

## Evals

- `evals/trigger-cases.json`
