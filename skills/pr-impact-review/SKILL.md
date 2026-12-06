---
name: pr-impact-review
description: Independently review a pull request, merge request, or base/head diff and trace its impact on callers, dependencies, and shared contracts. Use for evidence-backed merge decisions and review reports that need focused verification beyond the changed files.
---

# PR Impact Review

## Choose the Review Mode

- Use this skill for a complete independent review with related-code analysis and a single report.
- Use `code-review` for quick PR triage. Use `staged-review` when the user requests checkpoints and discussion between sections.

## Review the Proposed Change

1. Establish the target and the exact base and head commits. Use the PR comparison as the source for changed files, and verify that any local checks run against the reviewed revision. For multiple PRs, track each pair separately and call out dependencies between PRs. Record missing context instead of assuming it.
2. Read the change and trace changed contracts one step in each relevant direction. Inspect their callers, data producers, consumers, and the closest tests or rollout configuration. Follow further where you can name a concrete risk, such as a compatibility break, a migration ordering problem, or a stale consumer.
3. Compare behavior with the base to distinguish regressions from existing issues. Ground each finding in affected code, explain when it matters, and suggest a focused correction. Record unresolved questions separately from confirmed findings.
4. Choose checks based on the risk and available environment. Start with the narrowest relevant tests, type checks, or build checks. Expand coverage when a shared contract, build configuration, or release path warrants it. Record the command, outcome, and revision, and identify any checks you could not run. Distinguish local evidence from hosted CI results.
5. Before delivering, verify that the PR head is still current when possible. Label findings and checks with the reviewed SHA if the PR moved. Treat the review as read-only with respect to the PR and its implementation. Publish comments or change files only when requested, except for saving the review report.

## Deliver the Review

Lead with findings ordered by severity. Include file and line evidence, impact, and the suggested fix. If no findings remain, say so and record verification gaps.

Follow with what held up in the review, affected consumers or rollout steps, evidence from checks, open questions, and a merge recommendation backed by the reviewed revision. Save a Markdown report at the requested location. For an independent review with no location specified, use the repository's review-report convention or `docs/reports/` when the workspace is writable, and give the path in the response.
