---
name: pr-impact-review
description: Independently review a pull request, merge request, or base/head diff and trace its impact on callers, dependencies, and shared contracts. Use for evidence-backed merge decisions and review reports that need focused verification beyond the changed files.
---

# PR Impact Review

## Choose the Review Mode

- Use this skill for a complete independent review with related-code analysis and a single report.
- Use `code-review` for quick PR triage. Use `staged-review` when the user requests checkpoints and discussion between sections.

## Establish Independence

Review in a context that did not implement the change. The current task qualifies if it has no implementation history. Otherwise, when delegation is available and authorized, use a reviewer whose context excludes that history. Share the review target, requirements, user decisions, and verification limits. Let the reviewer draw their own conclusions from the code.

If you cannot establish an independent context, provide a handoff for a fresh task with the same inputs and explain that the independent verdict is pending.

## Review the Proposed Change

1. Establish the target and record the base and head commits. For a hosted PR, review its proposed diff from the merge base to the head and record the merge base if it differs from the target tip. For a local comparison, follow the range the user requested. Verify which revision any local checks use. For multiple PRs, track the revisions and dependencies separately. Describe the provenance of offline snapshots and call out inaccessible or truncated inputs.
2. Read the change and trace changed contracts one step in each relevant direction. Inspect their callers, data producers, consumers, and the closest tests or rollout configuration. Follow further where you can name a concrete risk, such as a compatibility break, a migration ordering problem, or a stale consumer.
3. Use the base to separate regressions, existing defects, and optional improvements. For each confirmed issue, identify evidence in the reviewed revision, the affected scenario, the consequence, and a focused correction. Set severity based on the consequence. Keep conditional risks and unknown external contracts visible as limitations or questions. A mocked check verifies only the behavior covered by its fixtures.
4. Choose checks based on risk and the available environment. Inspect project scripts before running them so their side effects and cost are clear. Start with focused tests or static checks and widen scope when a shared contract, build configuration, or release path requires it. Record the exact command, outcome, and revision. Separate local checks from hosted CI, and explain what remains unverified when a check is unavailable or skipped.
5. Before delivering, verify that the PR head is still current when possible. Label findings and checks with the reviewed SHA if the PR moved. Treat the review as read-only with respect to the PR and its implementation. Publish comments or change files only when requested, except for saving the review report.

## Deliver the Review

Give a self-contained Markdown review in chat and in the saved report. State the reviewed revisions and concise merge verdict, then present confirmed findings in severity order with file and line evidence. Follow with specific strengths, related impact, check results, limitations, and questions that could change the decision. Mention when no new defects were confirmed and distinguish merge readiness from production acceptance. The chat can be shorter when requested, with the full evidence preserved in the report.

Save the report at the requested location or follow the reviewed repository's convention. Otherwise, use `docs/reports/` in the original project, even when review runs in a temporary checkout. Name reports `YYYY-MM-DD-pr<N>-review.md`, `YYYY-MM-DD-mr<N>-review.md`, or `YYYY-MM-DD-local-review.md`. Add a numeric suffix on collision to preserve earlier reports. Confirm the file exists before linking it. When the destination is unknown or unwritable, provide the review in chat and state that the report is pending.
