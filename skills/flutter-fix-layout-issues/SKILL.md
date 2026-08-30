---
name: flutter-fix-layout-issues
description: Diagnose and fix Flutter constraint, overflow, viewport, keyboard, inset, and ParentData layout failures. Use for RenderFlex overflow, unbounded dimensions, RenderBox failures, or broken layouts at specific sizes.
---

# Fix Flutter Layout Issues

## Workflow

1. Reproduce the failure at the exact window size, text scale, orientation, keyboard state, and platform where it occurs.
2. Capture the first meaningful Flutter exception and widget path. Treat later `RenderBox was not laid out` messages as possible cascades.
3. Trace constraints from the failing child to its nearest size-owning parent.
4. Apply the smallest fix that restores the intended constraint contract.
5. Check nearby sizes and states so the fix does not move the failure elsewhere.
6. Add a regression widget test when the failing constraints can be represented in a test harness.
7. Run formatting, analysis, and the focused test suite.

## Diagnostic Hints

- Scrollable in an unconstrained `Column`: provide bounded height with `Expanded`, `Flexible`, or an intentionally sized parent.
- `TextField` or wide content in a `Row`: provide bounded width and verify wrapping or flex behavior.
- `RenderFlex overflowed`: inspect the oversized child, text scaling, spacing, and whether scrolling or wrapping matches product intent.
- `Incorrect use of ParentDataWidget`: ensure `Expanded`/`Flexible` and `Positioned` have the required direct parent.
- Keyboard-only failure: inspect `viewInsets`, safe areas, scaffold resize behavior, focus, and scroll-to-field behavior.

## Guardrails

- Diagnose the parent-child contract before adding wrappers.
- Do not add arbitrary fixed heights, `shrinkWrap: true`, clipping, or scrolling without considering cost and intended UX.
- Do not suppress an overflow indicator while leaving content inaccessible.
- Do not claim the issue is fixed after checking only one viewport when the original bug is responsive.

## Evals

- `evals/trigger-cases.json`
