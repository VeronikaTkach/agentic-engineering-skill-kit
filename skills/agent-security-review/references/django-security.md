# Django Security Review

Identify the installed Django version, the deployed settings module, and whether the changed views use Django REST Framework (DRF). Check the relevant controls against the project's version.

- **Middleware and CSRF.** Inspect `CsrfViewMiddleware`, view-level exemptions, the trusted origins list, and token handling for forms and JavaScript clients. For DRF, check the actual authentication classes on the view. Review login views explicitly because DRF session authentication's CSRF enforcement applies to authenticated requests.
- **Session cookies and deployment.** Review `SESSION_COOKIE_SECURE`, `SESSION_COOKIE_HTTPONLY`, `SESSION_COOKIE_SAMESITE`, and `CSRF_COOKIE_SECURE` alongside HTTPS and proxy settings. Verify `DEBUG` is disabled in production, `ALLOWED_HOSTS` is scoped, and any trusted proxy header is set by the proxy. Use Django's deploy checks with production-equivalent settings when available.
- **Object access.** Trace ownership and tenant scoping in view querysets and custom object lookups. For DRF, check object permissions on detail operations, explicit queryset filtering for lists, and authorization during creation. Check which serializer fields are writable and where owner or tenant values come from.
- **Queries.** Follow untrusted data into `raw()`, cursor calls, or custom SQL expressions. Check that values are bound separately from SQL text and that dynamic identifiers and operators come from server-defined choices.
- **Uploaded media.** Review server-side type and size controls, storage paths, and permissions on private downloads. Check how the storage or proxy serves untrusted content, especially content that a browser can render inline. Prefer a separate origin for publicly served untrusted uploads.

See [Django security](https://docs.djangoproject.com/en/stable/topics/security/) and [Django's CSRF guide](https://docs.djangoproject.com/en/stable/howto/csrf/) for framework-specific behavior.
