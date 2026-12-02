# Web Application Security Review

Start at the changed entry points. Trace untrusted data into the relevant query, render, outbound request, storage operation, or state transition. Include unchanged helpers or middleware when the control lives there. Review source, configuration, and existing tests. Use local tests with fixtures or mocked I/O to verify defensive controls.

| Area | Inspect | Evidence to look for |
| --- | --- | --- |
| Query injection | SQL and NoSQL query builders, raw queries, and persisted values reused in later queries | Bind values as parameters. Select dynamic identifiers and operators from server-defined options. Map validated request fields explicitly into NoSQL filters. |
| Unsafe HTML (XSS) | Server-rendered, stored, and client-rendered content, including rich text and DOM updates | Use framework escaping and safe DOM APIs. For deliberately supported HTML, require a trusted sanitizer and verify that URL-bearing fields use allowed schemes. |
| Outbound requests (SSRF) | URL fetchers, previews, imports, and webhooks with user-influenced destinations | Restrict destinations to approved schemes and hosts. Verify how redirect destinations and resolved addresses are checked. Confirm egress policy protects internal services and cloud metadata. |
| File handling | Upload validation, storage keys, permissions, and download responses | Enforce size and permitted content types server-side. Generate storage keys on the server, keep uploads outside executable paths, and enforce object access on download. Check browser handling of uploaded content served inline. |
| Object access and sessions | Object reads and writes, JWT verification, OAuth callbacks, and cookie settings | Derive actor identity from verified session context. Scope queries to the permitted actor or tenant. Verify token signatures against configured algorithms and trusted keys, and validate issuer, audience, and expiry. Check OAuth redirect matching, state binding, and PKCE where applicable. |
| Business rules and concurrency | Approval, redemption, payment, and other limited or irreversible operations | Enforce transitions on the server. Keep eligibility checks and state mutations atomic. Where retries or concurrent calls are possible, verify idempotency, scoped uniqueness, or conditional updates and check how duplicates are handled. |

For each finding, cite the affected code, explain the missing control and its impact, and suggest a focused fix. When proposing regression coverage, describe the expected control in observable terms, such as owner-scoped access, rejected unsupported uploads, or a single final state after repeated requests. Record assumptions about proxy, storage, or database configuration as unverified when the relevant configuration is unavailable.
