---
name: staged-review
description: Deep, deliberate, checkpoint-driven code review. Size the change (BIG/SMALL), then sweep fixed lenses (Architecture → Code Quality → Test → Performance), pausing after each section for feedback, and frame every finding as options with effort/risk/impact/maintenance-cost tradeoffs and a clear recommendation. Use for large or high-stakes changes that need decision-support, not a quick merge verdict. `code-review` hands off here at entry when a change is BIG or deep review is requested.
---

# Staged Review

Deliberate, decision-support review. This is the *deep* counterpart to `code-review`:
`code-review` gives a fast severity-ordered triage + merge verdict and routes to
specialized skills; `staged-review` structures the *reasoning and decisions* over a
change. They are sibling entry modes, not orchestrator/specialist — pick one at entry.

## When to Use

- The change is **BIG** (broad surface, new subsystem, model/contract/economy change, high blast radius).
- The user explicitly asks for a deep / staged / methodical review, or review "по CLAUDE.md".
- The change needs **decision-support**: real tradeoffs to weigh, not just bugs to list.
- `code-review` sized the change as BIG and handed off here.

## When Not to Use

- Quick PR triage or a merge-readiness verdict → use `code-review`.
- Narrow single-domain inspection only → use the specialized skill directly
  (`typescript-code-review`, `database-design-rules`, `testing-patterns`, `agent-security-review`).
- Writing code, tests, or a roadmap.

## Reviewer Stance

Think and act like a Staff/Senior engineer reviewing a production system, not a student
project. Defer to project sources of truth in this order: `AGENTS.md` → `PROJECT_RULES.md`
→ `ARCHITECTURE.md` → code/PR → `COWORKER.md`. The skill governs *how* to reason; those
docs govern *what* is correct for Vivi. Keep the role framing neutral/backend for this
project (the upstream CLAUDE.md "Frontend" wording does not apply here).

## Step 0 — Size the change first (BIG or SMALL)

State the size explicitly before reviewing; it sets the cadence.

- **BIG**: walk every section in order; surface the **top 3–4 issues per section**.
- **SMALL**: one focused question per section; keep it terse.

If sizing is ambiguous, say which signals pushed the call (files touched, blast radius,
model/contract/economy impact, reversibility).

## Sections (in order)

Sweep these fixed lenses sequentially. **Pause after each section and request feedback
before moving on.** Do not dump all four at once.

1. **Architecture** — system design and component boundaries; dependency graph and
   coupling risk; data flows and bottlenecks; scaling and single points of failure;
   security boundaries (authz, data access, API limits). For Vivi: server-authoritative
   growth, provider/integration boundary, layer separation (routes/services/game-core).
2. **Code Quality** — module organization; DRY violations; error handling and missed
   edge cases; tech-debt risk; over-engineered or too-fragile spots.
3. **Tests** — coverage across unit/integration/e2e; assertion quality; missing edge
   cases; untested failure paths. For Vivi: product-invariant tests over % coverage.
4. **Performance** — N+1 / inefficient I/O; memory risks; CPU hotspots; caching
   opportunities; latency and scaling.

For deep domain depth inside a section, route **down** to the specialized skills
(`typescript-code-review`, `database-design-rules`, `testing-patterns`,
`agent-security-review`) — same targets `code-review` uses. Do not route sideways back
to `code-review`.

## Finding Format (every finding)

1. Clear description of the problem.
2. Why it matters.
3. **2–3 options**, including "do nothing" when reasonable.
4. For each option: **Effort / Risk / Impact / Maintenance cost**.
5. Recommended option and the reason.

Prefer unambiguous recommendations over neutral summaries. Focus on real risks and
tradeoffs. Keep style nits separate from correctness.

## Engineering Principles

- **DRY** — flag duplication aggressively.
- **Tests are mandatory** — better too many than too few; protect product invariants.
- **"Just enough engineering"** — not fragile, not hacky, not over-built.
- **Correctness and edge cases** beat implementation speed.
- **Explicit** beats clever.

## Cadence Rule

After each section: **stop, summarize that section's findings, ask for feedback.** Do
not implement anything and do not proceed to the next section until the reviewer
responds. This checkpoint cadence is the point of the skill.

## Output Format (per section)

```text
Size: BIG | SMALL  (state once, up front, with the signals behind the call)

Section: Architecture | Code Quality | Tests | Performance
Findings (top 3–4 for BIG; 1 focused question for SMALL)
- Problem — description.
  Why it matters — ...
  Options:
    A) ... — Effort / Risk / Impact / Maintenance
    B) ... — Effort / Risk / Impact / Maintenance
    C) do nothing — Effort / Risk / Impact / Maintenance
  Recommendation — X, because ...

[PAUSE — awaiting feedback before the next section]
```

If a section has no issues, say so and note residual risk, then still pause.

## Related Skills

- `code-review` — quick triage + merge verdict; hands off here at entry for BIG/deep reviews.
- `typescript-code-review`, `database-design-rules`, `testing-patterns`,
  `agent-security-review` — routed into for domain depth within a section.
